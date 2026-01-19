import { getMemberProfileData } from "@/db/models/memberModel"
import { auth } from "@/lib/auth-server"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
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

  // Fix memberId casing/path here
  const memberId = session.user.memberid?.toString() || ""

  // Optional: handle missing memberId
  if (!memberId) {
    return NextResponse.json(
      { error: "Invalid session user ID" },
      { status: 400 }
    )
  }

  const data = await getMemberProfileData(slug, accessMode, memberId)
  return NextResponse.json(data)
}
