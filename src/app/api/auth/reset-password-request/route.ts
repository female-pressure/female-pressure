"use server"

import { NextResponse, NextRequest } from "next/server"
import {
  createPasswordResetHash,
  lookupWithEmailTobe,
} from "@/db/models/authModel"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { encryptObject } from "@/lib/crypto"
import { sendMail } from "@/lib/email"
import ResetPasswordEmail from "@/email/ResetPassword"

export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()

    // Generate token for password reset
    const token = createRandomString(64)
    const result = await createPasswordResetHash(data.email, token)

    // If no password reset hash was created
    if (!result) {
      const possibleMember = await lookupWithEmailTobe(data.email)

      if (possibleMember.length === 0) {
        // Email does not exist in DB
        return NextResponse.json(
          { errors: ["email_not_found"] },
          { status: 404 }
        )
      }

      const { old_login, member_status, member_id } = possibleMember[0]

      if (old_login && member_status === "member") {
        // Old member flow, send back token
        const encrypted = encryptObject({ memberId: member_id })
        const token = Buffer.from(encrypted).toString("base64")
        return NextResponse.json({ nextState: "old-member", token })
      }

      // Other member statuses handled here
      return NextResponse.json({ nextState: member_status })
    }

    if (result > 1) {
      // Should never happen - multiple records found
      return NextResponse.json(
        { errors: ["multiple_records_found"] },
        { status: 500 }
      )
    }

    // Build reset password URL and send email
    const resetPasswordUrl = buildUrl("member/reset-password", { token })
    const resetPasswordEmail = ResetPasswordEmail(resetPasswordUrl)
    await sendMail(data.email, resetPasswordEmail)

    // Success response
    return NextResponse.json({ nextState: "success" })
  } catch {
    return NextResponse.json(
      { errors: ["internal_server_error"] },
      { status: 500 }
    )
  }
}
