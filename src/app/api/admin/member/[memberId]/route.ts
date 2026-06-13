import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { fetchAdminMemberById } from "@/db/models/memberModel"

type Params = Promise<{ memberId: string }>

export async function GET(_: Request, { params }: { params: Params }) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const member = await fetchAdminMemberById(memberId)
  return NextResponse.json({ member })
}
