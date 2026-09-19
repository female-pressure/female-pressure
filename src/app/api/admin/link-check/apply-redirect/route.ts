import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { applyRedirect } from "@/db/models/brokenLinksModel"
import { requireAdminSection } from "@/lib/auth-server"
import { logError } from "@/lib/log"

// only the old link is sent: the new one is read from the last scan on the
// server, so no url from the browser ends up in the content
const applyRedirectSchema = z.object({
  link: z.string().trim().min(1),
})

// edit-pages, not info-area: this writes into press, links, podcasts, events
// and projects, so it asks for the level of the forms it stands in for.
// approval admins see the redirects, but not the button.
export async function POST(req: NextRequest) {
  const { denied, adminMemberId } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = applyRedirectSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid link" },
        { status: 400 }
      )
    }

    const applied = await applyRedirect(parsed.data.link, adminMemberId)
    if (!applied) {
      return NextResponse.json(
        {
          error:
            "this link is not a redirect in the latest scan, or it leads to a homepage",
        },
        { status: 409 }
      )
    }
    return NextResponse.json({ success: true, applied })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to apply the redirect"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
