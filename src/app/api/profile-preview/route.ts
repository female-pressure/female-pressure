import { getMemberProfileData } from "@/db/models/memberModel"
import { auth } from "@/lib/auth-server"
import { NextResponse } from "next/server"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

export async function GET(req: Request) {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const slug = searchParams.get("slug") ?? ""
  const access = searchParams.get("access") ?? "public"

  // Map frontend access to backend accessMode
  let accessMode: "self" | "member" | "public"
  if (access === "private") {
    accessMode = "self"
  } else if (access === "members") {
    accessMode = "member"
  } else {
    accessMode = "public"
  }

  const { memberId } = session.user

  // handle missing memberId
  if (!memberId) {
    return NextResponse.json(
      { error: "invalid session user id" },
      { status: 400 }
    )
  }

  try {
    const data = await getMemberProfileData(slug, accessMode, memberId)
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}
