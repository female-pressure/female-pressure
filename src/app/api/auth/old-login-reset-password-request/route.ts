"use server"

import { NextResponse, NextRequest } from "next/server"
import { decryptObject } from "@/lib/crypto"
import { verifyOldLoginMember } from "@/db/models/authModel"

export async function POST(req: NextRequest) {
  try {
    const data: { oldLogin: string; token: string } = await req.json()
    const decoded = Buffer.from(data.token, "base64").toString("ascii")
    const decrypted = decryptObject<{ memberId: string }>(decoded)
    if (!decrypted) {
      return Response.json({
        success: false,
        errors: ["invalid token. please start the process again."],
      })
    }
    const result = await verifyOldLoginMember(decrypted.memberId, data.oldLogin)
    if (result.length === 0) {
      return NextResponse.json(
        {
          errors:
            'sorry, we cannot find this username. please try another. if you can’t remember the username used for your account, please contact <a href="mailto:info@femalepressure.net" class="errorLink">info@femalepressure.net</> for help.',
        },
        { status: 404 }
      )
    }
    if (result.length > 1) {
      // this should never happen
      return NextResponse.json(
        { errors: "multiple records founds for your request." },
        { status: 500 }
      )
    }

    const redirectTo = `/member/verify-email/${data.token}`
    return Response.json({ redirectTo })
  } catch (error) {
    throw error
  }
}
