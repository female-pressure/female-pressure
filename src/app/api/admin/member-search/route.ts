import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { requireAdminSection } from "@/lib/auth-server"
import { findAdminMembersByName } from "@/db/models/searchModel"
import { logError } from "@/lib/log"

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
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to search members"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
