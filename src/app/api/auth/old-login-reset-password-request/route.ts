"use server"

import { NextResponse, NextRequest } from "next/server"
import { decryptObject } from "@/lib/crypto"
import { verifyOldLoginMember } from "@/db/models/authModel"

export async function POST(req: NextRequest) {
  try {
    const data: { oldLogin: string; token: string } = await req.json()

    // Decode the token
    const decoded = Buffer.from(data.token, "base64").toString("ascii")
    const decrypted = decryptObject<{ memberId: string }>(decoded)

    // Invalid token or failed decryption
    if (!decrypted) {
      return NextResponse.json({ errors: ["invalid_token"] }, { status: 400 })
    }

    // Check member in database
    const result = await verifyOldLoginMember(decrypted.memberId, data.oldLogin)

    if (result.length === 0) {
      return NextResponse.json(
        { errors: ["old_login_not_found"] },
        { status: 404 }
      )
    }

    if (result.length > 1) {
      return NextResponse.json(
        { errors: ["multiple_records_found"] },
        { status: 500 }
      )
    }

    // All good — redirect to verify-email route
    const redirectTo = `/member/verify-email/${data.token}`
    return NextResponse.json({ redirectTo })
  } catch {
    return NextResponse.json(
      { errors: ["internal_server_error"] },
      { status: 500 }
    )
  }
}
