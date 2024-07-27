"use server"

import { NextResponse, NextRequest } from "next/server"
import { resetPassword } from "@/db/models/authModel"

export async function POST(req: NextRequest) {
  try {
    const data: { token: string; password: string } = await req.json()

    if (!data.token || !data.password) {
      return NextResponse.json(
        { error: "token and/or password missing" },
        { status: 400 }
      )
    }

    if (data.password.length < 8) {
      return NextResponse.json(
        { error: "minimum length of 8 characters required" },
        { status: 400 }
      )
    }

    const result = await resetPassword(data.token, data.password)

    if (!result) {
      return NextResponse.json(
        { error: "password not reset, invalid token or token expired" },
        { status: 400 }
      )
    }

    return Response.json({ message: "password reset, please proceed to login" })
  } catch (error) {
    throw error
  }
}
