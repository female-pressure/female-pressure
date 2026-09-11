import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { updateMemberDiscloseLevelAsAdmin } from "@/db/models/memberModel"
import { discloseLevelSchema } from "@/lib/validation/schemas"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"
import { editLockProblem } from "@/lib/editLock"

export async function PUT(req: Request) {
  const { denied, session } = await requireAdminSection("admin-members")
  if (denied) {
    return denied
  }
  if (session.user.role !== "superadmin") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  try {
    const data = await req.json()
    const { memberId, ...rest } = data

    if (!memberId) {
      return NextResponse.json(
        { success: false, error: "member id required" },
        { status: 400 }
      )
    }

    const result = discloseLevelSchema.safeParse(rest)
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.flatten() },
        { status: 400 }
      )
    }
    const lockProblem = await editLockProblem(
      memberId.toString(),
      String(session.user.memberId)
    )
    if (lockProblem) {
      return NextResponse.json(
        { success: false, error: lockProblem },
        { status: 423 }
      )
    }
    const { name, value } = result.data
    const rowCount = await updateMemberDiscloseLevelAsAdmin(
      memberId.toString(),
      name,
      value
    )
    if (rowCount === 0) {
      return NextResponse.json(
        { success: false, error: "member deleted", deleted: true },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { success: false, ...databaseErrorResult(error) },
      { status: 500 }
    )
  }
}
