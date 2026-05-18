import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"

export async function GET() {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const result = await fetchJoinRequests()
    if (!result) {
      return NextResponse.json(
        { error: "no join requests found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, requests: result })
  } catch {
    return NextResponse.json(
      { error: "Join request could not be deleted" },
      { status: 500 }
    )
  }
}
