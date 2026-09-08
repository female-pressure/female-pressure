import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { fetchAdminMemberById } from "@/db/models/memberModel"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"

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
    // the body carries both forms: the panel appends the reference to its own
    // "could not load member", which says more than the generic message does.
    return NextResponse.json(databaseErrorResult(error), { status: 500 })
  }
}
