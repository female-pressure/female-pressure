import { NextRequest } from "next/server"
import { consentToGdpr, getMember } from "@/db/models/memberModel"
import { decryptObject } from "@/lib/crypto"
import { verifyEmailSchema } from "@/lib/validation/schemas"
import { initiateEmailVerification } from "@/lib/emailVerification"

export async function POST(req: NextRequest) {
  try {
    const reqData: { email: string; token: string } = await req.json()
    const email = reqData.email
    const token = reqData.token
    const decoded = Buffer.from(token, "base64").toString("ascii")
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
      // eslint-disable-next-line no-console
      console.error(`member ${memberId} not found in database`)
      return Response.json({
        success: false,
        errors: ["member not found in database"],
      })
    }

    const result = await initiateEmailVerification(
      memberId,
      email,
      member.greeting_name || "member"
    )
    if (result.isErr()) {
      return Response.json({
        success: false,
        errors: [result.error.message],
      })
    }
    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
