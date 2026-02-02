import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/better-auth"
import { SESSION_COOKIE_NAME } from "@/lib/auth-plugin"

/**
 * Logout from all devices - deletes all sessions for the current user
 */
export async function POST(req: NextRequest) {
  try {
    const response = await auth.api.signOutAllFp({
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
  } catch {
    // Clear cookie even on error
    const response = NextResponse.json(
      { success: false, error: "Failed to logout" },
      { status: 500 }
    )

    response.cookies.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    })

    return response
  }
}
