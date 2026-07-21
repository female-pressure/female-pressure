import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"
import { completeMailingListRequest } from "@/db/models/memberApplicationModel"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function POST(_: Request, context: RouteContext) {
  try {
    const session = await auth()
    const minLevel = ADMIN_SECTION_MIN_LEVEL["member-updates"]
    if (!hasAdminLevel(session?.user?.role, minLevel)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 })
    }

    const { memberId } = await context.params
    if (!/^\d+$/.test(memberId)) {
      return NextResponse.json({ error: "invalid member id" }, { status: 400 })
    }

    const result = await completeMailingListRequest(memberId)
    if (!result) {
      return NextResponse.json(
        { error: "mailing list request not found or already completed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "mailing list request could not be completed" },
      { status: 500 }
    )
  }
}
