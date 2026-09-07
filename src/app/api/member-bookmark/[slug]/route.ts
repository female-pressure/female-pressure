import { NextResponse, NextRequest } from "next/server"
import { notFound } from "next/navigation"
import { auth } from "@/lib/auth-server"
import { addBookmark, removeBookmark } from "@/db/models/memberModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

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

  // notFound() throws a control-flow error of next's own, so it stays outside
  // the catch below, which is only ever meant to see a failing query.
  const memberId = session.user.memberId.toString()
  try {
    const result = await addBookmark(memberId, slug)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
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
  try {
    const result = await removeBookmark(memberId, slug)
    return NextResponse.json({ result })
  } catch (error) {
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}
