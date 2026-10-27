import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import { suggestReplacement } from "@/db/models/linkChecksModel"
import { replaceEverywhere } from "@/db/models/linkReplacementModel"
import { hasAdminLevel } from "@/lib/adminAccess"
import { requireAdminSection } from "@/lib/auth-server"
import { urlValidator } from "@/lib/validation/validators"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

// suggest: any admin of the link queues; an empty target withdraws the
// suggestion. replace: superadmins only, it writes profiles and content
const replacementSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("suggest"),
    link: z.string().trim().min(1),
    target: z.union([z.literal(""), urlValidator]),
  }),
  z.object({
    action: z.literal("replace"),
    link: z.string().trim().min(1),
    target: urlValidator,
  }),
])

export async function POST(req: NextRequest) {
  const { denied, session, adminMemberId } =
    await requireAdminSection("info-area")
  if (denied) {
    return denied
  }
  try {
    const parsed = replacementSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid link" },
        { status: 400 }
      )
    }
    const { action, link } = parsed.data
    const target = parsed.data.target
      ? webLinkForStorage(parsed.data.target)
      : null

    if (action === "suggest") {
      const saved = await suggestReplacement(link, target, adminMemberId)
      return saved
        ? NextResponse.json({ success: true })
        : NextResponse.json({ error: "unknown link" }, { status: 404 })
    }

    if (!hasAdminLevel(session.user.role, "superadmin")) {
      return NextResponse.json(
        { error: "only a superadmin can replace a link" },
        { status: 403 }
      )
    }
    const result = await replaceEverywhere(link, target ?? "", adminMemberId)
    if (result.ok) {
      return NextResponse.json({ success: true, applied: result.applied })
    }
    const names = (result.names ?? []).join(", ")
    switch (result.reason) {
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
      case "same":
        return NextResponse.json(
          { error: "the new link is the same as the old one" },
          { status: 400 }
        )
      default:
        return NextResponse.json({ error: "unknown link" }, { status: 404 })
    }
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to save the new link") },
      { status: 500 }
    )
  }
}
