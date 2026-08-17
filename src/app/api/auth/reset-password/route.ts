import { NextResponse, NextRequest } from "next/server"
import { resetPassword } from "@/db/models/authModel"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"

interface RequestData {
  token: string
  password: string
}

export async function POST(req: NextRequest) {
  try {
    const { token, password }: RequestData = await req.json()

    if (!token || !password) {
      return NextResponse.json(
        { error: "token and/or password missing" },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "a minimum length of 8 characters is required" },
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

    await deleteAllSessionsForMember(result)

    return Response.json({ message: "password saved, please proceed to login" })
  } catch (error) {
    throw error
  }
}
