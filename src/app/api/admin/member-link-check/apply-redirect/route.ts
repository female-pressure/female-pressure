import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { applyMemberRedirect } from "@/db/models/memberLinkCheckModel"
import { hasAdminLevel } from "@/lib/adminAccess"
import { requireAdminSection } from "@/lib/auth-server"
import { logError } from "@/lib/log"

// only the old link is sent: the new one is read from the last scan on the
// server, so no url from the browser ends up on a profile
const applyMemberRedirectSchema = z.object({
  link: z.string().trim().min(1),
})

// from approval up, like the rest of the member link queue: any admin may apply
// a cosmetic redirect [https, www, trailing slash], only a superadmin any other.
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

    const allowAny = hasAdminLevel(session.user.role, "superadmin")
    const result = await applyMemberRedirect(
      parsed.data.link,
      adminMemberId,
      allowAny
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
              "this link is not a redirect in the latest scan, or it leads to a homepage",
          },
          { status: 409 }
        )
    }
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to apply the redirect"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
