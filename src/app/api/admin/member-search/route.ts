import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { requireAdminSection } from "@/lib/auth-server"
import { findAdminMembersByName } from "@/db/models/searchModel"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"

const searchTermSchema = z.string().trim().min(1).max(100)

export async function GET(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  const parsed = searchTermSchema.safeParse(
    req.nextUrl.searchParams.get("term") ?? ""
  )
  if (!parsed.success) {
    return NextResponse.json({ results: [] })
  }

  try {
    const results = await findAdminMembersByName(parsed.data)
    return NextResponse.json({ results })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to search members", false) },
      { status: 500 }
    )
  }
}
