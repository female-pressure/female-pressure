"use server"

import { NextResponse, NextRequest } from "next/server"
import { createPasswordResetHash } from "@/db/models/authModel"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/email"
import ResetPasswordEmail from "@/email/ResetPassword"

export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()
    const token = createRandomString(128)
    const result = await createPasswordResetHash(data.email, token)

    if (!result) {
      return NextResponse.json(
        { errors: "email does not exist" },
        { status: 404 }
      )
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
    if (process.env.NODE_ENV === "production") {
      sendMail(data.email, resetPasswordEmail)
    } else {
      // eslint-disable-next-line no-console
      console.log(resetPasswordEmail)
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
