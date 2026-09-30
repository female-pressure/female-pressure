import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { editLockProblem } from "@/lib/editLock"
import { getComment, setComment } from "@/db/models/memberCommentModel"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"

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
    return NextResponse.json(
      {
        ...databaseErrorResult(error),
        databaseText: error instanceof Error ? error.message : undefined,
      },
      { status: 500 }
    )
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
  let lockProblem: string | null
  try {
    lockProblem = await editLockProblem(memberId, adminMemberId)
  } catch (error) {
    return NextResponse.json(
      {
        ...databaseErrorResult(error),
        databaseText: error instanceof Error ? error.message : undefined,
      },
      { status: 500 }
    )
  }
  if (lockProblem) {
    // shown to the admin as written, after the field's own "comment could not
    // be saved", so it has to read as a sentence rather than as a status. 423
    // rather than 401, which the lock hook reads as an ended session
    return NextResponse.json({ error: lockProblem }, { status: 423 })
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
    return NextResponse.json(
      {
        ...databaseErrorResult(error),
        databaseText: error instanceof Error ? error.message : undefined,
      },
      { status: 500 }
    )
  }
}
