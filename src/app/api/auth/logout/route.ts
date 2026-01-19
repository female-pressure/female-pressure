import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/better-auth"

export async function POST(req: NextRequest) {
  try {
    // Call our custom fp-auth plugin sign-out endpoint
    const response = await auth.api.signOutFp({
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
