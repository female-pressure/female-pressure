import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { getMember, updateMemberDiscloseLevel } from "@/db/models/memberModel"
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

  const member = await getMember(memberId.toString())
  if (!member) {
    return NextResponse.json(
      { success: false, error: "member not found" },
      { status: 404 }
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
  await updateMemberDiscloseLevel(memberId.toString(), name, value)

  return NextResponse.json({ success: true })
}
