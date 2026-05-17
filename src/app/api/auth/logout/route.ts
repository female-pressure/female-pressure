import { NextRequest, NextResponse } from "next/server"
import { auth as betterAuth } from "@/lib/better-auth"
import { auth } from "@/lib/auth-server"

export async function POST(req: NextRequest) {
  try {
    // Verify user is logged in before logging out
    const session = await auth()
    if (!session?.user?.memberId) {
      return NextResponse.json(
        { success: false, error: "Not authenticated" },
        { status: 401 }
      )
    }

    // Call our custom fp-auth plugin sign-out endpoint
    const response = await betterAuth.api.signOutFp({
      headers: req.headers,
      asResponse: true,
    })

    // Create a new response
    const newResponse = NextResponse.json({ success: true })

    // Forward Set-Cookie headers from the auth response to clear the cookies
    const setCookieHeaders = response.headers.getSetCookie()
    for (const cookie of setCookieHeaders) {
      newResponse.headers.append("Set-Cookie", cookie)
    }

    return newResponse
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Sign out failed"
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
