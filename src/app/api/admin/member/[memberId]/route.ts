import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { MemberNotFoundError } from "@/db/db"
import { fetchAdminMemberById } from "@/db/models/memberModel"
import { adminDatabaseErrorResult } from "@/lib/validation/databaseErrors"
import { memberDeletedDuringEditError } from "@/lib/validation/errorMessages"

type Params = Promise<{ memberId: string }>

export async function GET(_: Request, { params }: { params: Params }) {
  const { denied } = await requireAdminSection("admin-members")
  if (denied) {
    return denied
  }

  const { memberId } = await params
  try {
    const member = await fetchAdminMemberById(memberId)
    return NextResponse.json({ member })
  } catch (error) {
    // deleted since the table loaded: expected, not a failure to quote a code for
    if (error instanceof MemberNotFoundError) {
      return NextResponse.json(
        { error: memberDeletedDuringEditError, deleted: true },
        { status: 404 }
      )
    }
    // the body carries both forms: the panel appends the reference to its own
    // "could not load member", which says more than the generic message does.
    return NextResponse.json(adminDatabaseErrorResult(error), { status: 500 })
  }
}
