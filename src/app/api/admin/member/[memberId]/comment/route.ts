import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { isMemberRecordLocked } from "@/db/models/memberModel"
import { getComment, setComment } from "@/db/models/memberCommentModel"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"
import { recordLockedError } from "@/lib/validation/errorMessages"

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
  try {
    const comment = await getComment(memberId)
    return NextResponse.json({ comment })
  } catch (error) {
    return NextResponse.json(databaseErrorResult(error), { status: 500 })
  }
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
  let isLocked: boolean
  try {
    isLocked = await isMemberRecordLocked(memberId, adminMemberId)
  } catch (error) {
    return NextResponse.json(databaseErrorResult(error), { status: 500 })
  }
  if (isLocked) {
    // shown to the admin as written, after the field's own "comment could not
    // be saved", so it has to read as a sentence rather than as a status
    return NextResponse.json({ error: recordLockedError }, { status: 401 })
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

  try {
    const result = await setComment(memberId, comment)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(databaseErrorResult(error), { status: 500 })
  }
}
