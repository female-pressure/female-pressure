import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { refreshSession } from "@/db/models/sessionModel"
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
} from "@/lib/auth-plugin"
import { logError } from "@/lib/log"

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
 * The session as the database has it, with rolling expiration: refreshed when
 * older than a day, cookie deleted when it is invalid or not allowed.
 */
export async function GET(request: NextRequest) {
  // Check if session cookie exists
  const hasCookie = request.cookies.has(SESSION_COOKIE_NAME)

  try {
    const session = await auth()

    // If session is invalid, delete the cookie and return null
    if (!session || !session.user?.memberId) {
      return createInvalidSessionResponse(hasCookie)
    }

    // Build success response
    const response = NextResponse.json({
      session: {
        userId: session.user.memberId,
        expiresAt: new Date(
          Date.now() + SESSION_DURATION_SECONDS * 1000
        ).toISOString(),
      },
      user: {
        id: session.user.memberId,
        email: session.user.email,
        name: session.user.name,
        memberId: session.user.memberId,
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
  } catch (error) {
    // a failed read is indistinguishable from "no session", so a database
    // outage would sign everyone out silently — logged, or nothing says so
    logError(error)
    return createInvalidSessionResponse(hasCookie)
  }
}
