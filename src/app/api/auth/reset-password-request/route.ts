import { NextResponse, NextRequest } from "next/server"
import {
  createPasswordResetHash,
  findPossibleMemberByEmail,
} from "@/db/models/authModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { encryptObject } from "@/lib/crypto"
import { sendMail } from "@/lib/email"
import { formatDuration } from "@/lib/timeFormat"
import ResetPasswordEmail from "@/email/ResetPassword"
import { logError } from "@/lib/log"

export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()
    const resetPasswordToken = createRandomString(64)

    const [resetRows, validityMinutes] = await Promise.all([
      createPasswordResetHash(data.email, resetPasswordToken),
      getMaxCatalogInterval("members", "pw_reset"),
    ])

    // no password reset hash was created
    if (resetRows.length === 0) {
      const possibleMember = await findPossibleMemberByEmail(data.email)

      if (possibleMember === null) {
        return NextResponse.json(
          { errors: ["email-not-found"] },
          { status: 404 }
        )
      }

      const { old_login, member_status, member_id } = possibleMember

      if (old_login && member_status === "member") {
        // old member legacy username flow, send back token
        const encrypted = encryptObject({ memberId: member_id })
        const token = Buffer.from(encrypted).toString("base64")
        return NextResponse.json({ nextState: "old-member", token })
      }

      return NextResponse.json({ nextState: member_status })
    }

    if (resetRows.length > 1) {
      // Should never happen - multiple records found
      return NextResponse.json(
        { errors: ["multiple-records-found"] },
        { status: 500 }
      )
    }

    const resetPasswordUrl = buildUrl("member/reset-password", {
      token: resetPasswordToken,
    })
    const linkValidity = formatDuration(validityMinutes)
    const resetPasswordEmail = ResetPasswordEmail(
      resetRows[0].greeting_name ?? "",
      resetPasswordUrl,
      linkValidity
    )
    await sendMail(data.email, resetPasswordEmail)

    return NextResponse.json({
      nextState: "success",
      linkValidity,
    })
  } catch (e) {
    logError(e)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}
