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
    const token = createRandomString(64)
    const result = await createPasswordResetHash(data.email, token)

    if (!result) {
      const possibleMember = await lookupWithEmailTobe(data.email)
      if (possibleMember.length === 0) {
        return NextResponse.json(
          { errors: "email does not exist" },
          { status: 404 }
        )
      }
      const { old_login, member_status, member_id } = possibleMember[0]
      if (old_login && member_status === "member") {
        const encrypted = encryptObject({ memberId: member_id })
        const token = Buffer.from(encrypted).toString("base64")
        return NextResponse.json({ nextState: "old-member", token })
      }
      return NextResponse.json({ nextState: member_status })
    }
    if (result > 1) {
      // this should never happen
      return NextResponse.json(
        { errors: "multiple records founds for your request" },
        { status: 500 }
      )
    }

    const resetPasswordUrl = buildUrl("member/reset-password", { token })
    const resetPasswordEmail = ResetPasswordEmail(resetPasswordUrl)
    sendMail(data.email, resetPasswordEmail)

    return Response.json({ nextState: "success" })
  } catch (error) {
    throw error
  }
}
