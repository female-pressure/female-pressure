"use server"

import type DatabaseError from "@/interfaces/DatabaseError"

import { NextRequest } from "next/server"
import { createVerifyEmailHash } from "@/db/models/authModel"
import { consentToGdpr, getMember } from "@/db/models/memberModel"
import { ZodError } from "zod"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { encryptObject, decryptObject } from "@/lib/crypto"
import { sendMail } from "@/lib/email"
import { verifyEmailSchema } from "@/lib/zod"
import VerifyEmailEmail from "@/email/VerifyEmail"

const VALID_MINUTES = 60

class CreateVerifyEmailHashError extends Error {}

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
    const gdprConsent = true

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

    try {
      const data = verifyEmailSchema.parse({ email, gdprConsent, token })
      const result = await createVerifyEmailHash(
        memberId,
        randomString,
        data.email,
        VALID_MINUTES
      )
      if (result === null) {
        throw new CreateVerifyEmailHashError(
          "email verification hash could not be created"
        )
      }
    } catch (e: unknown) {
      // the following errors are emitted by the update_members postgres function,
      // executed by database triggers, guarding updates to the members table.
      // to inspect the current code of the function, enter the postgres
      // shell and issue the command:
      // \sf update_members

      // eslint-disable-next-line no-console
      console.error(e)
      if (e instanceof ZodError) {
        return Response.json({
          success: false,
          errors: e.issues.map((i) => i.message),
        })
      }
      if (
        (e as DatabaseError).message.indexOf(
          "email_tobe exists in column email"
        ) > -1 ||
        (e as DatabaseError).message.indexOf(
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
          "sorry, there has been a database error. please try again or contact us if the problem persists",
        ],
      })
    }

    const verifyEmailUrl = buildUrl(`member/verify-email-redeem/${token}`)
    const verifyEmailEmail = VerifyEmailEmail(
      member.first_name || member.nickname || member.last_name || "member",
      verifyEmailUrl
    )
    try {
      sendMail(email, verifyEmailEmail)
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
      return Response.json({
        success: false,
        errors: ["email could not be sent"],
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
