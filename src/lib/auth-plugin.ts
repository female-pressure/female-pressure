/**
 * Custom Better Auth plugin for female:pressure authentication
 *
 * This plugin authenticates users directly against the members table
 * and creates database-backed sessions.
 */
import { createAuthEndpoint } from "better-auth/api"
import { z } from "zod"
import { login, AuthenticationFailure } from "@/db/models/authModel"
import {
  createSession,
  deleteSession,
  deleteAllSessionsForMember,
  deleteExpiredSessions,
  SESSION_DURATION_MS,
} from "@/db/models/sessionModel"
import { encryptObject } from "@/lib/crypto"

// Single session cookie name
export const SESSION_COOKIE_NAME = "fp-session"

// Session duration in seconds (for cookie maxAge)
export const SESSION_DURATION_SECONDS = SESSION_DURATION_MS / 1000

// Schema for login credentials (supports both email and legacy username)
const loginSchema = z.object({
  email: z.string().min(1), // Can be email OR legacy username
  password: z.string().min(1),
})

// Helper to check if user is admin
export function isAdminRole(role: string | null | undefined): boolean {
  return ["approval", "admin", "superadmin"].includes(role || "")
}

export const fpAuthPlugin = () => {
  return {
    id: "fp-auth",
    endpoints: {
      signInFp: createAuthEndpoint(
        "/sign-in/fp",
        {
          method: "POST",
          body: loginSchema,
          metadata: {
            openapi: {
              summary: "Sign in with female:pressure credentials",
              description:
                "Sign in using email/username and password against the members table",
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

          // Authenticate against members table
          const user = await login(email, password)

          if (!user) {
            throw new AuthenticationFailure("invalid credentials")
          }

          const { memberId, emailVerified, slug, role } = user
          const isAdmin = isAdminRole(role)

          // memberId should always exist for authenticated users
          if (!memberId) {
            throw new AuthenticationFailure("invalid user record")
          }

          // redirect to verify-email process if email is not verified
          if (!emailVerified) {
            const encrypted = encryptObject({ memberId })
            const token = Buffer.from(encrypted).toString("base64")
            return ctx.json({
              token: null,
              user: null,
              redirectTo: `/member/verify-email/${token}`,
            })
          }

          // Create session in database
          const sessionToken = await createSession(memberId)

          // Probabilistic cleanup: ~5% of logins trigger expired session cleanup
          if (Math.random() < 0.05) {
            // Run async, don't wait for it
            deleteExpiredSessions().catch(() => {
              // Ignore cleanup errors
            })
          }

          // Set session cookie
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

      // Sign out - delete current session
      signOutFp: createAuthEndpoint(
        "/sign-out/fp",
        {
          method: "POST",
          metadata: {
            openapi: {
              summary: "Sign out from female:pressure",
              description: "Deletes current session from database",
            },
          },
        },
        async (ctx) => {
          // Get session token from cookie
          const sessionToken = await ctx.getSignedCookie(
            SESSION_COOKIE_NAME,
            ctx.context.options.secret || ""
          )

          // Try unsigned cookie if signed doesn't work
          const token = sessionToken || ctx.getCookie(SESSION_COOKIE_NAME)

          if (token) {
            // Delete session from database
            await deleteSession(token)
          }

          // Clear the session cookie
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

      // Sign out from all devices - delete all sessions for member
      signOutAllFp: createAuthEndpoint(
        "/sign-out-all/fp",
        {
          method: "POST",
          metadata: {
            openapi: {
              summary: "Sign out from all devices",
              description: "Deletes all sessions for the current user",
            },
          },
        },
        async (ctx) => {
          // Get session token from cookie
          const token = ctx.getCookie(SESSION_COOKIE_NAME)

          if (!token) {
            return ctx.json({ success: false, error: "Not authenticated" })
          }

          // Import here to avoid circular dependency
          const { getSessionByToken } = await import("@/db/models/sessionModel")

          // Get current session to find member_id
          const session = await getSessionByToken(token)

          if (!session) {
            // Clear invalid cookie
            ctx.setCookie(SESSION_COOKIE_NAME, "", {
              httpOnly: true,
              secure: process.env.NODE_ENV === "production",
              sameSite: "lax",
              path: "/",
              maxAge: 0,
            })
            return ctx.json({ success: false, error: "Session not found" })
          }

          // Delete all sessions for this member
          const deletedCount = await deleteAllSessionsForMember(
            session.member_id.toString()
          )

          // Clear the session cookie
          ctx.setCookie(SESSION_COOKIE_NAME, "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
          })

          return ctx.json({ success: true, deletedSessions: deletedCount })
        }
      ),
    },
  }
}
