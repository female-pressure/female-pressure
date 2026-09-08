import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import {
  isMemberRecordLocked,
  lockMemberRecord,
  unlockMemberRecord,
} from "@/db/models/memberModel"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"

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
  try {
    const result = await lockMemberRecord(memberId, adminMemberId)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(databaseErrorResult(error), { status: 500 })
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
    return NextResponse.json(databaseErrorResult(error), { status: 500 })
  }
}
