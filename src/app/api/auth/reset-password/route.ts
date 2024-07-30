"use server"

import { NextResponse, NextRequest } from "next/server"
import { resetPassword } from "@/db/models/authModel"

interface RequestData {
  token: string
  password: string
  gdprConsent: boolean
}

export async function POST(req: NextRequest) {
  try {
    const { token, password, gdprConsent }: RequestData = await req.json()

    if (!token || !password) {
      return NextResponse.json(
        { error: "token and/or password missing" },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "minimum length of 8 characters required" },
        { status: 400 }
      )
    }

    const result = await resetPassword(token, password)

    if (!result) {
      return NextResponse.json(
        { error: "invalid token or token expired" },
        { status: 400 }
      )
    }

    return Response.json({ message: "password saved, please proceed to login" })
  } catch (error) {
    throw error
  }
}
