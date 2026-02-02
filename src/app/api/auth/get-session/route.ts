import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
  createSessionJwt,
} from "@/lib/auth-plugin"

// Refresh session if older than 1 day
const REFRESH_THRESHOLD_MS = 24 * 60 * 60 * 1000

/**
 * Helper to create a response that deletes the session cookie
 */
function createInvalidSessionResponse(hasCookie: boolean) {
  const response = NextResponse.json({ session: null, user: null })

  // Delete cookie if it existed but session is invalid
  if (hasCookie) {
    response.cookies.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0, // Delete cookie
    })
  }

  return response
}

/**
 * Custom get-session endpoint that reads from our encrypted JWT cookie.
 * Implements rolling expiration - refreshes the cookie if older than 1 day.
 * Deletes the cookie if session is invalid or user is not allowed.
 */
export async function GET(request: NextRequest) {
  // Check if session cookie exists
  const hasCookie = request.cookies.has(SESSION_COOKIE_NAME)

  try {
    const session = await auth()

    // If session is invalid, delete the cookie and return null
    if (!session || !session.user?.memberid) {
      return createInvalidSessionResponse(hasCookie)
    }

    // Session is valid - check if it needs refresh (rolling expiration)
    let needsRefresh = false
    if (session.issuedAt) {
      const issuedAt = new Date(session.issuedAt).getTime()
      const age = Date.now() - issuedAt
      needsRefresh = age > REFRESH_THRESHOLD_MS
    } else {
      // Old sessions without issuedAt should be refreshed
      needsRefresh = true
    }

    // Build success response
    const response = NextResponse.json({
      session: {
        userId: session.user.memberid,
        expiresAt: new Date(
          Date.now() + SESSION_DURATION_SECONDS * 1000
        ).toISOString(),
      },
      user: {
        id: session.user.memberid,
        email: session.user.email,
        name: session.user.name,
        // Custom fields
        memberid: session.user.memberid,
        slug: session.user.slug,
        role: session.user.role,
        isAdmin: session.user.isAdmin,
      },
    })

    // Refresh cookie only after validation confirms user is allowed
    if (needsRefresh) {
      const secret = process.env.AUTH_SECRET
      if (secret) {
        const encryptedSession = await createSessionJwt(
          session.user.memberid,
          secret
        )
        response.cookies.set(SESSION_COOKIE_NAME, encryptedSession, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: SESSION_DURATION_SECONDS,
        })
      }
    }

    return response
  } catch {
    // Error during validation - delete cookie and return null
    return createInvalidSessionResponse(hasCookie)
  }
}
