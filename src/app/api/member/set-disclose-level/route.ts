import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"
import { getMember, updateMemberDiscloseLevel } from "@/db/models/memberModel"
import { discloseLevelSchema } from "@/lib/validation/schemas"

export async function PUT(req: Request) {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const memberId = session.user.memberId?.toString() || ""
  const member = await getMember(memberId)
  if (!member) {
    return NextResponse.json(
      { success: false, error: "member not found" },
      { status: 404 }
    )
  }

  const data = await req.json()
  const result = discloseLevelSchema.safeParse(data)
  if (!result.success) {
    return NextResponse.json(
      { success: false, error: result.error.flatten() },
      { status: 400 }
    )
  }
  const { name, value } = result.data
  await updateMemberDiscloseLevel(memberId, name, value)

  return NextResponse.json({ success: true })
}
