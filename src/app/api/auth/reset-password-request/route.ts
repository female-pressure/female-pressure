import { NextResponse, NextRequest } from "next/server"
import {
  createPasswordResetHash,
  findPossibleMemberByEmail,
} from "@/db/models/authModel"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { encryptObject } from "@/lib/crypto"
import { sendMail } from "@/lib/email"
import ResetPasswordEmail from "@/email/ResetPassword"

export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()
    const resetPasswordToken = createRandomString(64)
    const result = await createPasswordResetHash(data.email, resetPasswordToken)

    // no password reset hash was created
    if (!result) {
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

    if (result > 1) {
      // Should never happen - multiple records found
      return NextResponse.json(
        { errors: ["multiple-records-found"] },
        { status: 500 }
      )
    }

    // Build reset password URL and send email
    const resetPasswordUrl = buildUrl("member/reset-password", {
      token: resetPasswordToken,
    })
    const resetPasswordEmail = ResetPasswordEmail(resetPasswordUrl)
    await sendMail(data.email, resetPasswordEmail)

    // Success response
    return NextResponse.json({ nextState: "success" })
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}
