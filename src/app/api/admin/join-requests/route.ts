import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"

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
    return NextResponse.json(
      {
        error: adminErrorMessage(
          error,
          "join requests could not be loaded",
          false
        ),
      },
      { status: 500 }
    )
  }
}
