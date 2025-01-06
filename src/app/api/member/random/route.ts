"use server"

import { NextResponse } from "next/server"
import { getRandomMember } from "@/db/models/randomMemberModel"

export async function GET() {
  const randomMember = await getRandomMember()
  return NextResponse.json({ randomMember })
}
