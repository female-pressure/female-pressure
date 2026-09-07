import { NextResponse } from "next/server"
import { getRandomMember } from "@/db/models/randomMemberModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

export async function GET() {
  try {
    const randomMember = await getRandomMember()
    return NextResponse.json({ randomMember })
  } catch (error) {
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}
