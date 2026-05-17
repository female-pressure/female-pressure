import { NextResponse, NextRequest } from "next/server"
import { notFound } from "next/navigation"
import { auth } from "@/lib/auth-server"
import { followMember, unfollowMember } from "@/db/models/memberModel"

type Params = Promise<{ slug: string }>

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const { slug } = await params
  if (session === null || session.user?.memberId === undefined) {
    return notFound()
  }

  const memberId = session.user.memberId.toString()
  const result = await followMember(memberId, slug)
  return NextResponse.json({ result })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Params }
) {
  const session = await auth()
  const { slug } = await params
  if (session === null || session.user?.memberId === undefined) {
    return notFound()
  }

  const memberId = session.user.memberId.toString()
  const result = await unfollowMember(memberId, slug)
  return NextResponse.json({ result })
}
