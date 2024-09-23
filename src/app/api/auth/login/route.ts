"use server"

import { NextResponse, NextRequest } from "next/server"
import { ZodError } from "zod"
import { auth, signIn } from "../../../../app/auth"
import { AuthenticationFailure } from "@/db/models/authModel"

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
    if (error instanceof ZodError) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    if (error instanceof AuthenticationFailure) {
      return NextResponse.json({ error: error.message }, { status: 401 })
    }
    return NextResponse.json(
      { error: "authentication failed" },
      { status: 401 }
    )
  }
}
