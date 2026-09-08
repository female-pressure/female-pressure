import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { deleteMemberApplication } from "@/db/models/memberApplicationModel"
import { logError } from "@/lib/log"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function DELETE(_: Request, context: RouteContext) {
  try {
    const { denied } = await requireAdminSection("join-requests")
    if (denied) {
      return denied
    }
    const { memberId } = await context.params
    if (!/^\d+$/.test(memberId)) {
      return NextResponse.json({ error: "invalid member id" }, { status: 400 })
    }

    const result = await deleteMemberApplication(memberId)
    if (!result) {
      return NextResponse.json(
        { error: "join request not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    return NextResponse.json(
      { error: "join request could not be deleted" },
      { status: 500 }
    )
  }
}
