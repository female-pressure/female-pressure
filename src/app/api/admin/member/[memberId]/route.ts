import { NextResponse } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { fetchAdminMemberById } from "@/db/models/memberModel"

type Params = Promise<{ memberId: string }>

export async function GET(_: Request, { params }: { params: Params }) {
  const { denied } = await requireAdminSection("admin-members")
  if (denied) {
    return denied
  }

  const { memberId } = await params
  const member = await fetchAdminMemberById(memberId)
  return NextResponse.json({ member })
}
