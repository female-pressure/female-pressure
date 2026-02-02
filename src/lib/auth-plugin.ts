/**
 * Custom Better Auth plugin for female:pressure authentication
 *
 * This plugin authenticates users directly against the members table
 * and creates a single encrypted JWT session cookie.
 * User role/status is checked against the database on every request.
 */
import { createAuthEndpoint } from "better-auth/api"
import { signJWT } from "better-auth/crypto"
import { z } from "zod"
import { login, AuthenticationFailure } from "@/db/models/authModel"
import { encryptObject, encryptString } from "@/lib/crypto"

// Single session cookie name
const SESSION_COOKIE_NAME = "fp-session"

// Session duration: 30 days
const SESSION_DURATION_SECONDS = 30 * 24 * 60 * 60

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

          // Get the auth secret
          const secret = ctx.context.options.secret || process.env.AUTH_SECRET
          if (!secret) {
            throw new Error("AUTH_SECRET is not configured")
          }

          // Create minimal JWT payload - only memberId, expiry, and issue time
          // User role/status will be fetched from DB on each request
          const now = Date.now()
          const expiresAt = new Date(now + SESSION_DURATION_SECONDS * 1000)
          const sessionPayload = {
            memberId,
            expiresAt: expiresAt.toISOString(),
            issuedAt: new Date(now).toISOString(),
          }

          // Sign the session payload as JWT
          const sessionJwt = await signJWT(
            sessionPayload,
            secret,
            SESSION_DURATION_SECONDS
          )

          // Encrypt the signed JWT
          const encryptedSession = encryptString(sessionJwt)

          // Set single session cookie
          ctx.setCookie(SESSION_COOKIE_NAME, encryptedSession, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: SESSION_DURATION_SECONDS,
          })

          return ctx.json({
            token: memberId,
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

      // Custom sign-out endpoint that clears the session cookie
      signOutFp: createAuthEndpoint(
        "/sign-out/fp",
        {
          method: "POST",
          metadata: {
            openapi: {
              summary: "Sign out from female:pressure",
              description: "Clears session cookie",
            },
          },
        },
        async (ctx) => {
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
    },
  }
}

// Export constants and helpers for use in other modules
export { SESSION_COOKIE_NAME, SESSION_DURATION_SECONDS }

// Helper to create a new session JWT (for rolling expiration)
export async function createSessionJwt(
  memberId: string,
  secret: string
): Promise<string> {
  const now = Date.now()
  const expiresAt = new Date(now + SESSION_DURATION_SECONDS * 1000)
  const sessionPayload = {
    memberId,
    expiresAt: expiresAt.toISOString(),
    issuedAt: new Date(now).toISOString(),
  }
  const sessionJwt = await signJWT(sessionPayload, secret, SESSION_DURATION_SECONDS)
  return encryptString(sessionJwt)
}
