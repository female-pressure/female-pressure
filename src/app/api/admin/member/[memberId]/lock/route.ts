import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import {
  isMemberRecordLocked,
  lockMemberRecord,
  memberLockState,
  ownLock,
  unlockMemberRecord,
} from "@/db/models/memberModel"
import { adminDatabaseErrorResult } from "@/lib/validation/databaseErrors"

type Params = Promise<{ memberId: string }>

export async function GET(
  request: NextRequest,
  { params }: { params: Params }
) {
  const { denied, adminMemberId } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  const { memberId } = await params
  try {
    // the own lock: held, taken or expired (null: the record is gone)
    if (request.nextUrl.searchParams.has("own")) {
      const state = await memberLockState(memberId, adminMemberId)
      return NextResponse.json({ state })
    }
    const result = await isMemberRecordLocked(memberId, adminMemberId)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(adminDatabaseErrorResult(error), { status: 500 })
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
  try {
    const result = await lockMemberRecord(memberId, adminMemberId)
    // the seconds let the table say when the lock runs out while the panel is
    // still open; the token lets the page release only its own lock
    const lock = await ownLock(memberId, adminMemberId)
    return NextResponse.json({
      result,
      secondsLeft: lock?.secondsLeft ?? null,
      token: lock?.token ?? null,
    })
  } catch (error) {
    return NextResponse.json(adminDatabaseErrorResult(error), { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Params }
) {
  const { denied, adminMemberId } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  const { memberId } = await params
  const token = request.nextUrl.searchParams.get("token")
  if (!token || !/^\d+$/.test(token)) {
    return NextResponse.json(
      { error: "lock token missing or malformed" },
      { status: 400 }
    )
  }
  try {
    const result = await unlockMemberRecord(memberId, adminMemberId, token)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(adminDatabaseErrorResult(error), { status: 500 })
  }
}
