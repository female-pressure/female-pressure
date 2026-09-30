import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { completeMailingListRequest } from "@/db/models/memberApplicationModel"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function POST(_: Request, context: RouteContext) {
  try {
    const { denied } = await requireAdminSection("member-updates")
    if (denied) {
      return denied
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
  } catch (error) {
    return NextResponse.json(
      {
        error: adminErrorMessage(
          error,
          "mailing list request could not be completed"
        ),
      },
      { status: 500 }
    )
  }
}
