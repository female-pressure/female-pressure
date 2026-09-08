import { NextResponse, NextRequest } from "next/server"
import { resetPassword } from "@/db/models/authModel"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

interface RequestData {
  token: string
  password: string
}

export async function POST(req: NextRequest) {
  try {
    const { token, password }: RequestData = await req.json()

    if (!token || !password) {
      return NextResponse.json(
        { errors: ["token and/or password missing"] },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { errors: ["a minimum length of 8 characters is required"] },
        { status: 400 }
      )
    }

    const result = await resetPassword(token, password)

    if (!result) {
      return NextResponse.json(
        { errors: ["invalid token or token expired"] },
        { status: 400 }
      )
    }

    await deleteAllSessionsForMember(result)

    return Response.json({ message: "password saved, please proceed to login" })
  } catch (error) {
    return NextResponse.json(
      { errors: [genericDatabaseError(error)] },
      { status: 500 }
    )
  }
}
