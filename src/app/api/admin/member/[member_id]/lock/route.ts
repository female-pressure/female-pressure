import { NextResponse, NextRequest } from "next/server"
import { forbidden } from "next/navigation"
import { auth } from "@/lib/auth-server"
import {
  isMemberRecordLocked,
  lockMemberRecord,
  unlockMemberRecord,
} from "@/db/models/memberModel"

type Params = Promise<{ member_id: string }>

export async function GET(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberid
  if (!adminMemberId) {
    forbidden()
    return
  }

  const { member_id } = await params
  const result = await isMemberRecordLocked(member_id, adminMemberId)
  return NextResponse.json({ result })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberid
  if (!adminMemberId) {
    forbidden()
    return
  }

  const { member_id } = await params
  const result = await lockMemberRecord(member_id, adminMemberId)
  return NextResponse.json({ result })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberid
  if (!adminMemberId) {
    forbidden()
    return
  }

  const { member_id } = await params
  const result = await unlockMemberRecord(member_id, adminMemberId)
  return NextResponse.json({ result })
}
