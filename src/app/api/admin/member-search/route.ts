import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/auth-server"
import { findAdminMembersByName } from "@/db/models/searchModel"

const searchTermSchema = z.string().trim().min(1).max(100)

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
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
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to search members"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
