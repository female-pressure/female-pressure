import { NextResponse, NextRequest } from "next/server"
import { hasOldLogin, verifyOldLoginMember } from "@/db/models/authModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { decodeMemberToken, encodeMemberToken } from "@/lib/verifyToken"
import { logError } from "@/lib/log"
import { isRateLimited } from "@/lib/rateLimit"

export async function POST(req: NextRequest) {
  if (isRateLimited(req.headers, "oldLogin")) {
    return NextResponse.json({ errors: ["too-many-requests"] }, { status: 429 })
  }

  try {
    const data: { oldLogin: string; token: string } = await req.json()

    const memberId = decodeMemberToken(data.token, "old_login_reset_password")

    // invalid, expired, or her email is verified by now
    if (!memberId || !(await hasOldLogin(memberId))) {
      return NextResponse.json({ errors: ["invalid-token"] }, { status: 400 })
    }

    const result = await verifyOldLoginMember(memberId, data.oldLogin)

    if (result.length === 0) {
      return NextResponse.json(
        { errors: ["username-not-found"] },
        { status: 404 }
      )
    }

    if (result.length > 1) {
      return NextResponse.json(
        { errors: ["multiple-records-found"] },
        { status: 500 }
      )
    }

    const verifyEmailRequestToken = encodeMemberToken(
      memberId,
      "verify_email_request",
      await getMaxCatalogInterval("members", "email_verify")
    )
    const redirectTo = `/member/verify-email/${verifyEmailRequestToken}`
    return NextResponse.json({ redirectTo })
  } catch (error) {
    logError(error)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}
