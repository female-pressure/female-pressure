import { NextRequest, NextResponse } from "next/server"
import { auth as betterAuth } from "@/lib/better-auth"
import { auth } from "@/lib/auth-server"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { SESSION_COOKIE_NAME } from "@/lib/auth-plugin"
import { logError } from "@/lib/log"

/**
 * Logout from all devices - deletes all sessions for a user
 * - Users can log out themselves
 * - Admins can log out any user by providing memberId in the body
 */
export async function POST(req: NextRequest) {
  try {
    // Verify user is logged in
    const session = await auth()
    if (!session?.user?.memberId) {
      return NextResponse.json(
        { success: false, error: "not authenticated" },
        { status: 401 }
      )
    }

    // Check if a target memberId was provided (admin logging out another user)
    const body = await req.json().catch(() => ({}))
    const targetMemberId = body.memberId as string | undefined

    // If targeting a different user, must be admin
    if (targetMemberId && targetMemberId !== session.user.memberId) {
      if (!session.user.isAdmin) {
        return NextResponse.json(
          { success: false, error: "only admins can log out other users" },
          { status: 403 }
        )
      }

      // Admin logging out another user - delete their sessions directly
      const deletedCount = await deleteAllSessionsForMember(targetMemberId)
      return NextResponse.json({
        success: true,
        deletedSessions: deletedCount,
        targetMemberId,
      })
    }

    // User logging out themselves - use the plugin endpoint
    const response = await betterAuth.api.signOutAllFp({
      headers: req.headers,
      asResponse: true,
    })

    const result = await response.json()

    const newResponse = NextResponse.json(result)

    // Forward Set-Cookie headers to delete the cookie
    for (const cookie of response.headers.getSetCookie()) {
      newResponse.headers.append("Set-Cookie", cookie)
    }

    return newResponse
  } catch (error) {
    logError(error)
    return NextResponse.json(
      { success: false, error: "failed to logout" },
      { status: 500 }
    )
  }
}

/**
 * Admin endpoint to log out a specific user
 * DELETE /api/auth/logout-all?memberId=123
 */
export async function DELETE(req: NextRequest) {
  try {
    // Verify user is logged in and is admin
    const session = await auth()
    if (!session?.user?.memberId) {
      return NextResponse.json(
        { success: false, error: "not authenticated" },
        { status: 401 }
      )
    }

    if (!session.user.isAdmin) {
      return NextResponse.json(
        { success: false, error: "admin access required" },
        { status: 403 }
      )
    }

    const memberId = req.nextUrl.searchParams.get("memberId")
    if (!memberId) {
      return NextResponse.json(
        { success: false, error: "memberId parameter required" },
        { status: 400 }
      )
    }

    // Delete all sessions for the target member
    const deletedCount = await deleteAllSessionsForMember(memberId)

    // If admin is logging out themselves, also clear their cookie
    if (memberId === session.user.memberId) {
      const response = NextResponse.json({
        success: true,
        deletedSessions: deletedCount,
        targetMemberId: memberId,
      })

      response.cookies.set(SESSION_COOKIE_NAME, "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      })

      return response
    }

    return NextResponse.json({
      success: true,
      deletedSessions: deletedCount,
      targetMemberId: memberId,
    })
  } catch (error) {
    logError(error)
    return NextResponse.json(
      { success: false, error: "failed to logout user" },
      { status: 500 }
    )
  }
}
