"use server"

import { NextResponse, NextRequest } from "next/server"
import { createPasswordResetHash } from "@/db/models/authModel"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/email"

const senderEmail = "machine@femalepressure.net"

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
    if (process.env.NODE_ENV === "production") {
      sendMail(senderEmail, data.email, "reset your password", resetPasswordUrl)
    } else {
      // eslint-disable-next-line no-console
      console.log(resetPasswordUrl)
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
