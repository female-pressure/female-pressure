import { NextResponse, NextRequest } from "next/server"
import { auth } from "@/lib/auth-server"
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
  const session = await auth()
  const adminMemberId = session?.user.memberId
  if (!adminMemberId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const result = await isMemberRecordLocked(memberId, adminMemberId)
  return NextResponse.json({ result })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberId
  if (!adminMemberId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const result = await lockMemberRecord(memberId, adminMemberId)
  return NextResponse.json({ result })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const adminMemberId = session?.user.memberId
  if (!adminMemberId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { memberId } = await params
  const result = await unlockMemberRecord(memberId, adminMemberId)
  return NextResponse.json({ result })
}
