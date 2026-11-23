import type { Role } from "@/interfaces/Role"
import { createAuthEndpoint } from "better-auth/api"
import { z } from "zod"
import { login, AuthenticationFailure } from "@/db/models/authModel"
import {
  createSession,
  deleteSession,
  deleteExpiredSessions,
  SESSION_DURATION_MS,
} from "@/db/models/sessionModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { encodeMemberToken } from "@/lib/verifyToken"
import { hasAdminLevel } from "@/lib/adminAccess"

export const SESSION_COOKIE_NAME = "fp-session"

export const SESSION_DURATION_SECONDS = SESSION_DURATION_MS / 1000

const loginSchema = z.object({
  email: z.string().min(1), // or a legacy username
  password: z.string().min(1),
})

export function isAdminRole(role: Role | null | undefined): boolean {
  return hasAdminLevel(role, "approval")
}

export function canRevokeApproval(role: Role | null | undefined): boolean {
  return hasAdminLevel(role, "admin")
}

export const fpAuthPlugin = () => ({
  id: "fp-auth",
  endpoints: {
    signInFp: createAuthEndpoint(
      "/sign-in/fp",
      {
        method: "POST",
        body: loginSchema,
        metadata: {
          // only via auth.api: the routes in front of it apply the rate limit
          SERVER_ONLY: true,
          openapi: {
            summary: "sign in with female:pressure credentials",
            description:
              "sign in using email/username and password against the members table",
            responses: {
              200: {
                description: "Success",
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        token: { type: "string" },
                        user: { $ref: "#/components/schemas/User" },
                        redirectTo: { type: "string" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      async (ctx) => {
        const { email, password } = ctx.body

        const user = await login(email, password)

        if (!user) {
          throw new AuthenticationFailure("invalid credentials")
        }

        const { memberId, emailVerified, slug, role } = user
        const isAdmin = isAdminRole(role)

        if (!memberId) {
          throw new AuthenticationFailure("invalid user record")
        }

        if (!emailVerified) {
          const verifyEmailRequestToken = encodeMemberToken(
            memberId,
            "verify_email_request",
            await getMaxCatalogInterval("members", "email_verify")
          )
          return ctx.json({
            token: null,
            user: null,
            redirectTo: `/member/verify-email/${verifyEmailRequestToken}`,
          })
        }

        const sessionToken = await createSession(memberId)

        if (Math.random() < 0.05) {
          deleteExpiredSessions().catch(() => {
            // ignore cleanup errors
          })
        }

        ctx.setCookie(SESSION_COOKIE_NAME, sessionToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: SESSION_DURATION_SECONDS,
        })

        return ctx.json({
          token: sessionToken,
          user: {
            id: memberId,
            email,
            slug,
            role,
            isAdmin,
          },
        })
      }
    ),

    signOutFp: createAuthEndpoint(
      "/sign-out/fp",
      {
        method: "POST",
        metadata: {
          SERVER_ONLY: true,
          openapi: {
            summary: "Sign out from female:pressure",
            description: "Deletes current session from database",
          },
        },
      },
      async (ctx) => {
        const token = ctx.getCookie(SESSION_COOKIE_NAME)

        if (token) {
          await deleteSession(token)
        }

        ctx.setCookie(SESSION_COOKIE_NAME, "", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 0,
        })

        return ctx.json({ success: true })
      }
    ),
  },
})
