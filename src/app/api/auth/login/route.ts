"use server"

import { NextResponse, NextRequest } from "next/server"
import { auth, signIn } from "../../../../app/auth"

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })
    return Response.json({ result })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "user / password combo does not exist" },
      { status: 401 }
    )
  }
}
