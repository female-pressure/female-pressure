import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import {
  isMemberRecordLocked,
  lockMemberRecord,
  lockSecondsLeft,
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
    // lets the table say when the lock runs out while the panel is still open
    const secondsLeft = await lockSecondsLeft(memberId, adminMemberId)
    return NextResponse.json({ result, secondsLeft })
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
  try {
    const result = await unlockMemberRecord(memberId, adminMemberId)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(adminDatabaseErrorResult(error), { status: 500 })
  }
}
