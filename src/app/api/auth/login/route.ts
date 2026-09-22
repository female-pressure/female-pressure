import { NextResponse, NextRequest } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/better-auth"
import { AuthenticationFailure } from "@/db/models/authModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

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
    // the door itself, with no session behind it, so no error's own text may
    // go out: a ZodError dumps the schema, anything else can carry postgres
    // text naming tables and constraints, and LoginForm shows what it gets
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "please enter your email address and password" },
        { status: 400 }
      )
    }
    // AuthenticationFailure is ours, and deliberately says the same thing for a
    // wrong address as for a wrong password
    if (error instanceof AuthenticationFailure) {
      return NextResponse.json({ error: error.message }, { status: 401 })
    }

    // not a rejected login but a fault, so 500 rather than 401. the real error
    // is logged behind a reference the caller can quote.
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}
