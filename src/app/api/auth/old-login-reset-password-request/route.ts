import { NextResponse, NextRequest } from "next/server"
import { decryptObject } from "@/lib/crypto"
import { verifyOldLoginMember } from "@/db/models/authModel"
import { logError } from "@/lib/log"

export async function POST(req: NextRequest) {
  try {
    const data: { oldLogin: string; token: string } = await req.json()

    const decoded = Buffer.from(data.token, "base64").toString("ascii")
    const decrypted = decryptObject<{ memberId: string }>(decoded)

    // invalid token or failed decryption
    if (!decrypted) {
      return NextResponse.json({ errors: ["invalid-token"] }, { status: 400 })
    }

    // check if there is a member by that legacy username in the database
    const result = await verifyOldLoginMember(decrypted.memberId, data.oldLogin)

    if (result.length === 0) {
      return NextResponse.json(
        { errors: ["username-not-found"] },
        { status: 404 }
      )
    }

    if (result.length > 1) {
      return NextResponse.json(
        { errors: ["multiple-records-found"] },
        { status: 500 }
      )
    }

    // all good — redirect to verify-email route
    const redirectTo = `/member/verify-email/${data.token}`
    return NextResponse.json({ redirectTo })
  } catch (error) {
    logError(error)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}
