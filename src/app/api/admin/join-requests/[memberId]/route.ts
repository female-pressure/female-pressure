import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { deleteMemberApplication } from "@/db/models/memberApplicationModel"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { editLockProblem } from "@/lib/editLock"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function DELETE(_: Request, context: RouteContext) {
  try {
    const { denied, adminMemberId } = await requireAdminSection("join-requests")
    if (denied) {
      return denied
    }
    const { memberId } = await context.params
    if (!/^\d+$/.test(memberId)) {
      return NextResponse.json({ error: "invalid member id" }, { status: 400 })
    }

    const lockProblem = await editLockProblem(memberId, adminMemberId)
    if (lockProblem) {
      return NextResponse.json({ error: lockProblem }, { status: 423 })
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
    return NextResponse.json(
      {
        error: adminErrorMessage(
          error,
          "join request could not be deleted",
          false
        ),
      },
      { status: 500 }
    )
  }
}
