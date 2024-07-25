"use server"

import { NextResponse, NextRequest } from "next/server"
import { createPasswordResetHash } from "@/db/models/authModel"
import { createRandomString } from "@/lib/auth"
import { buildUrl } from "@/lib/app"

export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()
    const token = createRandomString(128)
    const result = await createPasswordResetHash(data.email, token)

    if (result && result === 0) {
      return NextResponse.json(
        { errors: "email does not exist" },
        { status: 404 }
      )
    }
    if (result && result > 1) {
      // this should never happen
      return NextResponse.json(
        { errors: "multiple records founds for your request" },
        { status: 500 }
      )
    }

    const resetPasswordUrl = buildUrl("reset-password-flow", { token })
    if (process.env.NODE_ENV !== "production") {
      console.log(resetPasswordUrl)
    }

    return Response.json({ success: true })
  } catch (error) {
    throw error
  }
}
