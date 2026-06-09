import { NextResponse, NextRequest } from "next/server"
import { auth } from "@/lib/auth-server"
import { isMemberRecordLocked } from "@/db/models/memberModel"
import { getComment, setComment } from "@/db/models/memberCommentModel"

type Params = Promise<{ memberId: string }>

export async function GET(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberId
  if (!adminMemberId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const comment = await getComment(memberId)
  return NextResponse.json({ comment })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberId
  if (!adminMemberId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const isLocked = await isMemberRecordLocked(memberId, adminMemberId)
  if (isLocked) {
    return NextResponse.json({ error: "member record locked" }, { status: 401 })
  }

  const { comment } = await request.json()
  const result = await setComment(memberId, comment)

  return NextResponse.json({ result })
}
