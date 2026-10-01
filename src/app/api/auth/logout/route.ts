import { NextRequest, NextResponse } from "next/server"
import { auth as betterAuth } from "@/lib/better-auth"
import { auth } from "@/lib/auth-server"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.memberId) {
      return NextResponse.json(
        { success: false, error: "not authenticated" },
        { status: 401 }
      )
    }

    const response = await betterAuth.api.signOutFp({
      headers: req.headers,
      asResponse: true,
    })

    const newResponse = NextResponse.json({ success: true })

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
