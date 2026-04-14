import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { deleteJoinRequest } from "@/db/models/memberApplicationModel"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function DELETE(_: Request, context: RouteContext) {
  try {
    const session = await auth()
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { memberId } = await context.params
    if (!/^\d+$/.test(memberId)) {
      return NextResponse.json({ error: "Invalid member id" }, { status: 400 })
    }

    const result = await deleteJoinRequest(memberId)
    if (!result) {
      return NextResponse.json(
        { error: "Join request not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "Join request could not be deleted" },
      { status: 500 }
    )
  }
}
