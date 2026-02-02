import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { refreshSession } from "@/db/models/sessionModel"
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
} from "@/lib/auth-plugin"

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
      maxAge: 0,
    })
  }

  return response
}

/**
 * Custom get-session endpoint that reads from database.
 * Implements rolling expiration - refreshes session if older than 1 day.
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
        memberid: session.user.memberid,
        slug: session.user.slug,
        role: session.user.role,
        isAdmin: session.user.isAdmin,
      },
    })

    // Refresh session if needed (rolling expiration)
    if (session.needsRefresh && session.sessionToken) {
      // Update expires_at in database
      await refreshSession(session.sessionToken)

      // Refresh cookie with new maxAge
      response.cookies.set(SESSION_COOKIE_NAME, session.sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_DURATION_SECONDS,
      })
    }

    return response
  } catch {
    // Error during validation - delete cookie and return null
    return createInvalidSessionResponse(hasCookie)
  }
}
