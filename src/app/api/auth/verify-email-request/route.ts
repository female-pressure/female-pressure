"use server"

import { NextResponse, NextRequest } from "next/server"
import { createVerifyEmailHash } from "@/db/models/authModel"
import { consentToGdpr } from "@/db/models/memberModel"
import { buildUrl } from "@/lib/app"
import { encryptObject, decryptObject } from "@/lib/crypto"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/mail"

const senderEmail = "machine@femalepressure.net"

class MailTransportError extends Error {}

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

    let result
    try {
      result = await createVerifyEmailHash(memberId, randomString, email)
    } catch (e: any) {
      if (e.message.indexOf("email_tobe exists in column email") > -1) {
        return Response.json({
          success: false,
          errors: [
            "sorry, this email is already associated with another account. please choose a different address.",
          ],
        })
      }
    }
    if (!result) {
      return Response.json({
        success: false,
        errors: ["there's been a database error"],
      })
    }

    const verifyEmailUrl = buildUrl(`member/verify-email-redeem/${token}`)
    if (process.env.NODE_ENV === "production") {
      try {
        sendMail(
          senderEmail,
          email,
          "verify your email address",
          verifyEmailUrl
        )
          // eslint-disable-next-line no-console
          .then(console.log)
          .catch(() => {
            throw new MailTransportError()
          })
      } catch (e) {
        return Response.json({
          success: false,
          errors: ["email could not be sent"],
        })
      }
    } else {
      // eslint-disable-next-line no-console
      console.log(verifyEmailUrl)
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
