"use server"

import { NextResponse, NextRequest } from "next/server"
import { createVerifyEmailHash } from "@/db/models/authModel"
import { consentToGdpr, getMember } from "@/db/models/memberModel"
import { buildUrl } from "@/lib/app"
import { encryptObject, decryptObject } from "@/lib/crypto"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/email"
import VerifyEmail from "@/email/VerifyEmail"

const senderEmail = "machine@femalepressure.net"

class MailTransportError extends Error {}

export async function POST(req: NextRequest) {
  try {
    const reqData: { email: string; token: string } = await req.json()
    const email = reqData.email
    const memberToken = reqData.token
    const decoded = Buffer.from(memberToken, "base64").toString("ascii")
    const decrypted = decryptObject<{ memberId: string }>(decoded)
    if (!decrypted) {
      return Response.json({
        success: false,
        errors: ["invalid data"],
      })
    }

    const { memberId } = decrypted
    if (!(await consentToGdpr(memberId))) {
      return Response.json({
        success: false,
        errors: ["gdpr consent not persisted"],
      })
    }

    const member = await getMember(memberId)
    if (!member) {
      // eslint-disable-next-line no-console
      console.error(`member ${memberId} not found in database`)
      return Response.json({
        success: false,
        errors: ["member not found in database"],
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
      // the following errors are emitted by the update_members postgres function,
      // executed by database triggers, guarding updates to the members table.
      // its code is not part of this repository and their form may change
      // independently of the app.
      // to inspect the current code of the function, enter the postgres
      // shell and issue the command:
      // \sf update_members

      // eslint-disable-next-line no-console
      console.error(e)
      if (
        e.message.indexOf("email_tobe exists in column email") > -1 ||
        e.message.indexOf(
          'duplicate key value violates unique constraint "members_email_tobe_key"'
        ) > -1
      ) {
        return Response.json({
          success: false,
          errors: [
            "sorry, this email is already associated with another account. please choose a different address.",
          ],
        })
      }
      return Response.json({
        success: false,
        errors: [
          "sorry, there's been a database error. please try again or contact us if the problem persists",
        ],
      })
    }

    const verifyEmailUrl = buildUrl(`member/verify-email-redeem/${token}`)
    const verifyEmail = VerifyEmail(member.first_name, verifyEmailUrl)
    // only send out an actual email in production, log the content of the email
    // to the console in development mode
    if (process.env.NODE_ENV === "production") {
      try {
        sendMail(
          senderEmail,
          email,
          verifyEmail.subject,
          verifyEmail.body
        ).catch((e) => {
          // eslint-disable-next-line no-console
          console.error(e)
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
      console.log(verifyEmail)
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
