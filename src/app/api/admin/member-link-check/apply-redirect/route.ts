import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { applyRedirectEverywhere } from "@/db/models/linkReplacementModel"
import { applyMemberRedirect } from "@/db/models/memberLinkCheckModel"
import { hasAdminLevel } from "@/lib/adminAccess"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"

// the browser sends only the old link; the new one is looked up in linkchecks,
// so a tampered request cannot write any other url
const applyMemberRedirectSchema = z.object({
  link: z.string().trim().min(1),
})

// from approval up, like the rest of the member link queue: any admin may apply
// a cosmetic redirect (https, www, trailing slash) to the profiles, only a
// superadmin any other, and hers goes into every place that carries the link.
// the model checks the rule again, so the page's buttons are not the guard.
export async function POST(req: NextRequest) {
  const { denied, session, adminMemberId } =
    await requireAdminSection("info-area")
  if (denied) {
    return denied
  }
  try {
    const parsed = applyMemberRedirectSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid link" },
        { status: 400 }
      )
    }

    if (hasAdminLevel(session.user.role, "superadmin")) {
      const everywhere = await applyRedirectEverywhere(
        parsed.data.link,
        adminMemberId
      )
      if (everywhere.ok) {
        return NextResponse.json({
          success: true,
          profiles: everywhere.applied.profiles,
          applied: everywhere.applied,
        })
      }
      const holders = (everywhere.names ?? []).join(", ")
      if (everywhere.reason === "locked") {
        return NextResponse.json(
          { error: `another admin is locking the profile of ${holders}` },
          { status: 423 }
        )
      }
      if (everywhere.reason === "duplicate") {
        return NextResponse.json(
          { error: `the profile of ${holders} already has the new link` },
          { status: 409 }
        )
      }
      return NextResponse.json(
        {
          error:
            "this link is not a permanent redirect, or it leads to a homepage",
        },
        { status: 409 }
      )
    }

    const result = await applyMemberRedirect(
      parsed.data.link,
      adminMemberId,
      false
    )
    if (result.ok) {
      return NextResponse.json({ success: true, profiles: result.profiles })
    }

    const names = (result.names ?? []).join(", ")
    switch (result.reason) {
      case "not-cosmetic":
        return NextResponse.json(
          { error: "only a superadmin can apply this redirect" },
          { status: 403 }
        )
      case "locked":
        return NextResponse.json(
          { error: `another admin is locking the profile of ${names}` },
          { status: 423 }
        )
      case "duplicate":
        return NextResponse.json(
          { error: `the profile of ${names} already has the new link` },
          { status: 409 }
        )
      case "gone":
        return NextResponse.json(
          { error: "no member profile carries this link any more" },
          { status: 404 }
        )
      default:
        return NextResponse.json(
          {
            error:
              "this link is not a permanent redirect, or it leads to a homepage",
          },
          { status: 409 }
        )
    }
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to apply the redirect") },
      { status: 500 }
    )
  }
}
