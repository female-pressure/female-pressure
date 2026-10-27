import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { applyRedirect } from "@/db/models/linkChecksModel"
import { applyRedirectEverywhere } from "@/db/models/linkReplacementModel"
import { hasAdminLevel } from "@/lib/adminAccess"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"

// the browser sends only the old link; the new one is looked up in linkchecks,
// so a tampered request cannot write any other url
const applyRedirectSchema = z.object({
  link: z.string().trim().min(1),
})

// edit-pages, not info-area: this writes into press, links, podcasts, events
// and projects, so it asks for the level of the forms it stands in for.
// approval admins see the redirects, but not the button. a superadmin's also
// writes the member profiles that carry the link
export async function POST(req: NextRequest) {
  const { denied, session, adminMemberId } =
    await requireAdminSection("edit-pages")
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

    if (hasAdminLevel(session.user.role, "superadmin")) {
      const result = await applyRedirectEverywhere(
        parsed.data.link,
        adminMemberId
      )
      if (result.ok) {
        return NextResponse.json({ success: true, applied: result.applied })
      }
      const names = (result.names ?? []).join(", ")
      if (result.reason === "locked") {
        return NextResponse.json(
          { error: `another admin is locking the profile of ${names}` },
          { status: 423 }
        )
      }
      if (result.reason === "duplicate") {
        return NextResponse.json(
          { error: `the profile of ${names} already has the new link` },
          { status: 409 }
        )
      }
    }

    const applied = await applyRedirect(parsed.data.link, adminMemberId)
    if (!applied) {
      return NextResponse.json(
        {
          error:
            "this link is not a permanent redirect, or it leads to a homepage",
        },
        { status: 409 }
      )
    }
    return NextResponse.json({ success: true, applied })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to apply the redirect") },
      { status: 500 }
    )
  }
}
