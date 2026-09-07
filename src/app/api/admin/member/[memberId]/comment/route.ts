import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { isMemberRecordLocked } from "@/db/models/memberModel"
import { getComment, setComment } from "@/db/models/memberCommentModel"

type Params = Promise<{ memberId: string }>

export async function GET(
  request: NextRequest,
  { params }: { params: Params }
) {
  const { denied } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  const { memberId } = await params
  const comment = await getComment(memberId)
  return NextResponse.json({ comment })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  const { denied, adminMemberId } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  const { memberId } = await params
  const isLocked = await isMemberRecordLocked(memberId, adminMemberId)
  if (isLocked) {
    return NextResponse.json({ error: "member record locked" }, { status: 401 })
  }

  // the comment field cancels the request still in flight on every keystroke,
  // which can cut the body short while it is being read. the next, uncancelled
  // request carries the same text, so this only has to not throw.
  let comment: string
  try {
    comment = (await request.json()).comment
  } catch {
    return NextResponse.json({ error: "invalid request body" }, { status: 400 })
  }

  const result = await setComment(memberId, comment)

  return NextResponse.json({ result })
}
