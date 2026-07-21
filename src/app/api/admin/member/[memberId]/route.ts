import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"
import { fetchAdminMemberById } from "@/db/models/memberModel"

type Params = Promise<{ memberId: string }>

export async function GET(_: Request, { params }: { params: Params }) {
  const session = await auth()
  const minLevel = ADMIN_SECTION_MIN_LEVEL["admin-members"]
  if (!hasAdminLevel(session?.user?.role, minLevel)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const member = await fetchAdminMemberById(memberId)
  return NextResponse.json({ member })
}
