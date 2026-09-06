import { NextResponse, NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import {
  isMemberRecordLocked,
  lockMemberRecord,
  unlockMemberRecord,
} from "@/db/models/memberModel"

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
  const result = await isMemberRecordLocked(memberId, adminMemberId)
  return NextResponse.json({ result })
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
  const result = await lockMemberRecord(memberId, adminMemberId)
  return NextResponse.json({ result })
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
  const result = await unlockMemberRecord(memberId, adminMemberId)
  return NextResponse.json({ result })
}
