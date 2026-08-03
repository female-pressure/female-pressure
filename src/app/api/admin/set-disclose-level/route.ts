import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { updateMemberDiscloseLevelAsAdmin } from "@/db/models/memberModel"
import { discloseLevelSchema } from "@/lib/validation/schemas"

export async function PUT(req: Request) {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }
  if (session.user.role !== "superadmin") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  const data = await req.json()
  const { memberId, ...rest } = data

  if (!memberId) {
    return NextResponse.json(
      { success: false, error: "member id required" },
      { status: 400 }
    )
  }

  const result = discloseLevelSchema.safeParse(rest)
  if (!result.success) {
    return NextResponse.json(
      { success: false, error: result.error.flatten() },
      { status: 400 }
    )
  }
  const { name, value } = result.data
  const rowCount = await updateMemberDiscloseLevelAsAdmin(
    memberId.toString(),
    name,
    value
  )
  if (rowCount === 0) {
    return NextResponse.json(
      { success: false, error: "member deleted", deleted: true },
      { status: 404 }
    )
  }

  return NextResponse.json({ success: true })
}
