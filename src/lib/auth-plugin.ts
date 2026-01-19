/**
 * Custom Better Auth plugin for female:pressure authentication
 *
 * This plugin authenticates users directly against the members table
 * and creates JWT sessions without requiring the account table.
 */
import { createAuthEndpoint } from "better-auth/api"
import { signJWT } from "better-auth/crypto"
import { z } from "zod"
import { login, AuthenticationFailure } from "@/db/models/authModel"
import { encryptObject } from "@/lib/crypto"
import type { Role } from "@/interfaces/Role"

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
            throw new AuthenticationFailure("Invalid credentials")
          }

          // Handle pg lowercase property names
          const userAny = user as unknown as Record<string, unknown>
          const memberId = String(
            (userAny.memberid as number) ?? (userAny.memberId as number) ?? ""
          )
          const userEmail = (userAny.email as string) ?? email
          const emailVerified = userAny.emailverified ?? userAny.emailVerified
          const userSlug = (userAny.slug as string) ?? ""
          const userRole = ((userAny.role as Role) ?? "member") as Role
          const isAdmin = isAdminRole(userRole)

          // Check if email is verified
          if (!emailVerified) {
            const encrypted = encryptObject({ memberId })
            const token = Buffer.from(encrypted).toString("base64")
            return ctx.json({
              token: null,
              user: null,
              redirectTo: `/member/verify-email/${token}`,
            })
          }

          // Create session data
          const now = new Date()
          const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000) // 30 days
          const sessionToken = `fp-${memberId}-${Date.now()}-${Math.random().toString(36).slice(2)}`

          const session = {
            id: `session-${memberId}-${Date.now()}`,
            token: sessionToken,
            userId: memberId,
            expiresAt: expiresAt.toISOString(),
            createdAt: now.toISOString(),
            updatedAt: now.toISOString(),
            // Additional session fields for JWT
            memberid: memberId,
            slug: userSlug,
            role: userRole,
            isAdmin,
          }

          const userData = {
            id: memberId,
            email: userEmail,
            name: userEmail,
            emailVerified: !!emailVerified,
            createdAt: now.toISOString(),
            updatedAt: now.toISOString(),
          }

          // Create JWT payload with session and user data for the session_data cookie
          const sessionDataPayload = {
            session,
            user: userData,
            updatedAt: Date.now(),
          }

          // Get the auth secret from context options
          const secret = ctx.context.options.secret || process.env.AUTH_SECRET
          if (!secret) {
            throw new Error("AUTH_SECRET is not configured")
          }

          // Sign the session data as a JWT (Better Auth uses signJWT for jwt strategy)
          const expiresIn = 30 * 24 * 60 * 60 // 30 days in seconds
          const sessionDataJwt = await signJWT(
            sessionDataPayload,
            secret,
            expiresIn
          )

          // Get cookie names and attributes from context
          const sessionTokenCookie = ctx.context.authCookies?.sessionToken
          const sessionDataCookie = ctx.context.authCookies?.sessionData

          // Fallback cookie names if context doesn't provide them
          const tokenCookieName =
            sessionTokenCookie?.name || "better-auth.session_token"
          const dataCookieName =
            sessionDataCookie?.name || "better-auth.session_data"

          // Set the session_token cookie (the signed session token)
          await ctx.setSignedCookie(tokenCookieName, sessionToken, secret, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: expiresIn,
            ...(sessionTokenCookie?.attributes || {}),
          })

          // Set the session_data cookie (cached session data as JWT)
          ctx.setCookie(dataCookieName, sessionDataJwt, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 300, // 5 minutes cache
            ...(sessionDataCookie?.attributes || {}),
          })

          return ctx.json({
            token: sessionToken,
            user: {
              id: memberId,
              email: userEmail,
              slug: userSlug,
              role: userRole,
              isAdmin,
            },
          })
        }
      ),

      // Custom sign-out endpoint that just clears cookies (no database operation)
      signOutFp: createAuthEndpoint(
        "/sign-out/fp",
        {
          method: "POST",
          metadata: {
            openapi: {
              summary: "Sign out from female:pressure",
              description: "Clears session cookies without database operations",
            },
          },
        },
        async (ctx) => {
          // Get cookie names from context or use defaults
          const sessionTokenCookie = ctx.context.authCookies?.sessionToken
          const sessionDataCookie = ctx.context.authCookies?.sessionData

          const tokenCookieName =
            sessionTokenCookie?.name || "better-auth.session_token"
          const dataCookieName =
            sessionDataCookie?.name || "better-auth.session_data"

          // Clear the session cookies by setting them to empty with immediate expiration
          ctx.setCookie(tokenCookieName, "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
          })

          ctx.setCookie(dataCookieName, "", {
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
