"use server"

import { NextResponse, NextRequest } from "next/server"
import { getRandomMember } from "@/db/models/randomMemberModel"

export async function GET(req: NextRequest) {
  const randomMember = await getRandomMember()
  return NextResponse.json({ randomMember })
}
