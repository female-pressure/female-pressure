"use server"

import { NextResponse, NextRequest } from "next/server"
import { createPasswordResetHash } from "@/db/models/authModel"
import { createRandomString } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()
    const token = createRandomString(128)

    const result = await createPasswordResetHash(data.email, token)

    if (result && result === 1) {
      return Response.json({ success: true })
    } else {
      return NextResponse.json(
        { errors: "email does not exist" },
        { status: 404 }
      )
    }
  } catch (error) {
    throw error
  }
}
