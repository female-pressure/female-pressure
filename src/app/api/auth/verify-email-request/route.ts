"use server"

import { NextResponse, NextRequest } from "next/server"
import { createVerifyEmailHash } from "@/db/models/authModel"
import { consentToGdpr } from "@/db/models/memberModel"
import { buildUrl } from "@/lib/app"
import { encryptObject, decryptObject } from "@/lib/crypto"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/mail"

const senderEmail = "machine@femalepressure.net"

export async function POST(req: NextRequest) {
  try {
    const reqData: { email: string; token: string } = await req.json()
    const email = reqData.email
    const memberToken = reqData.token
    const decoded = Buffer.from(memberToken, "base64").toString("ascii")
    const member = decryptObject<{ memberId: string }>(decoded)
    if (!member) {
      return Response.json({
        success: false,
        errors: ["invalid data"],
      })
    }

    const { memberId } = member
    if (!(await consentToGdpr(memberId))) {
      return Response.json({
        success: false,
        errors: ["gdpr consent not persisted"],
      })
    }

    const randomString = createRandomString(64)
    const token = Buffer.from(
      encryptObject({ randomString, memberId })
    ).toString("base64")
    const result = await createVerifyEmailHash(memberId, randomString, email)
    if (result === 0) {
      return Response.json({
        success: false,
        errors: ["verify email hash not created"],
      })
    }

    const verifyEmailUrl = buildUrl(`member/verify-email-redeem/${token}`)
    if (process.env.NODE_ENV === "production") {
      sendMail(senderEmail, email, "verify your email address", verifyEmailUrl)
    } else {
      // eslint-disable-next-line no-console
      console.log(verifyEmailUrl)
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
