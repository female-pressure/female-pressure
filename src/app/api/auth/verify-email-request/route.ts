import { NextRequest } from "next/server"
import {
  consentToGdpr,
  getMember,
  getMemberNotifyAddress,
} from "@/db/models/memberModel"
import { verifyEmailSchema } from "@/lib/validation/schemas"
import { initiateEmailVerification } from "@/lib/emailVerification"
import { logError } from "@/lib/log"
import { decodeMemberToken } from "@/lib/verifyToken"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"
import { invalidTokenError } from "@/lib/validation/errorMessages"

export async function POST(req: NextRequest) {
  try {
    const reqData: { email: string; token: string } = await req.json()
    const email = reqData.email
    const token = reqData.token
    const memberId = decodeMemberToken(token, "verify_email_request")
    const address = memberId ? await getMemberNotifyAddress(memberId) : null
    if (!memberId || !address || address.email_verified) {
      return Response.json({
        success: false,
        errors: [invalidTokenError],
      })
    }

    if (!(await consentToGdpr(memberId))) {
      return Response.json({
        success: false,
        errors: [invalidTokenError],
      })
    }
    const gdprConsent = true
    {
      const result = verifyEmailSchema.safeParse({ email, token, gdprConsent })
      if (!result.success) {
        return Response.json({
          success: false,
          errors: result.error.flatten().fieldErrors,
        })
      }
    }

    const member = await getMember(memberId)
    if (!member) {
      logError(`member ${memberId} not found in database`)
      return Response.json({
        success: false,
        errors: [invalidTokenError],
      })
    }

    const result = await initiateEmailVerification(
      memberId,
      email,
      member.greetingName || "member"
    )
    if (result.isErr()) {
      return Response.json({
        success: false,
        errors: [result.error.message],
      })
    }
    return Response.json({ success: true })
  } catch (error) {
    return Response.json(
      { success: false, errors: [genericDatabaseError(error)] },
      { status: 500 }
    )
  }
}
