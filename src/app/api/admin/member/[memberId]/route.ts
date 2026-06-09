import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { fetchMemberById } from "@/db/models/memberModel"

type Params = Promise<{ memberId: string }>

export async function GET(_: Request, { params }: { params: Params }) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const member = await fetchMemberById(memberId)
  return NextResponse.json({ member })
}
