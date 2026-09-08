import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"
import { logError } from "@/lib/log"

export async function GET() {
  const { denied } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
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
  } catch (error) {
    logError(error)
    return NextResponse.json(
      { error: "join requests could not be loaded" },
      { status: 500 }
    )
  }
}
