import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { setLinkOk } from "@/db/models/brokenLinksModel"
import { requireAdminSection } from "@/lib/auth-server"
import { logError } from "@/lib/log"

// ok true marks the link checked and alive, false marks it broken, null puts it
// back in the undecided pile [the undo]. link is the primary key of the row in
// the last scan, so nothing else is needed to identify it.
const linkOkSchema = z.object({
  link: z.string().trim().min(1),
  ok: z.boolean().nullable(),
})

// info-area, not edit-pages: this writes brokenlinks.ok and its comment and
// nothing else, so it sits at the level of the page it is called from. the
// admin's member id goes into the comment.
export async function PATCH(req: NextRequest) {
  const { denied, adminMemberId } = await requireAdminSection("info-area")
  if (denied) {
    return denied
  }
  try {
    const parsed = linkOkSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid link check data",
        },
        { status: 400 }
      )
    }

    const { link, ok } = parsed.data
    const updated = await setLinkOk(link, ok, adminMemberId)
    if (!updated) {
      return NextResponse.json(
        { error: "this link is not part of the latest scan any more" },
        { status: 404 }
      )
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to save the link state"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
