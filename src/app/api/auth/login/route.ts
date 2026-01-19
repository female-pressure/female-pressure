import { NextResponse, NextRequest } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/better-auth"
import { AuthenticationFailure } from "@/db/models/authModel"

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    // Call our custom fp-auth plugin endpoint with asResponse: true
    // This returns a Response object that includes the Set-Cookie headers
    const response = await auth.api.signInFp({
      body: { email, password },
      headers: req.headers,
      asResponse: true,
    })

    // Parse the response body to check for redirects
    const result = await response.json()

    // Check if we need to redirect for email verification
    if (result.redirectTo) {
      return NextResponse.json({ redirectTo: result.redirectTo })
    }

    // Create a new response with the result and forward the cookies
    const newResponse = NextResponse.json({ result })

    // Forward Set-Cookie headers from the auth response
    const setCookieHeaders = response.headers.getSetCookie()
    for (const cookie of setCookieHeaders) {
      newResponse.headers.append("Set-Cookie", cookie)
    }

    return newResponse
  } catch (error) {
    // Check for Zod validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    if (error instanceof AuthenticationFailure) {
      return NextResponse.json({ error: error.message }, { status: 401 })
    }

    const errorMessage =
      error instanceof Error ? error.message : "authentication failed"
    return NextResponse.json({ error: errorMessage }, { status: 401 })
  }
}
