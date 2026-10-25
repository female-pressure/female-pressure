import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { setVerdict } from "@/db/models/linkChecksModel"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"

// verdict: null takes it back (the undo). link is the row's primary key in
// linkchecks, so nothing else identifies it
const verdictSchema = z.object({
  link: z.string().trim().min(1),
  verdict: z.enum(["ok", "broken"]).nullable(),
})

// info-area, not edit-pages: this writes the verdict in linkchecks and its row
// in linkcheck_changes and nothing else, so it sits at the level of the page it
// is called from. the admin's member id goes into both.
export async function PATCH(req: NextRequest) {
  const { denied, adminMemberId } = await requireAdminSection("info-area")
  if (denied) {
    return denied
  }
  try {
    const parsed = verdictSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid link check data",
        },
        { status: 400 }
      )
    }

    const { link, verdict } = parsed.data
    const updated = await setVerdict(link, verdict, adminMemberId)
    if (!updated) {
      return NextResponse.json(
        { error: "this link is not checked any more" },
        { status: 404 }
      )
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to save the link state") },
      { status: 500 }
    )
  }
}
