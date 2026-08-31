import { NextRequest, NextResponse } from "next/server"
import { auth as betterAuth } from "@/lib/better-auth"
import { auth } from "@/lib/auth-server"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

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
    // as in the login route: the error's own text can name schemas, tables and
    // constraints, so it is logged behind a reference instead of returned
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}
