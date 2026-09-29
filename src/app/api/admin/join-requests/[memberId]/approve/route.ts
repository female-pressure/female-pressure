import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

import footer from "@/email/footer"
import { requireAdminSection } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/email"
import { approveMemberApplication } from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { composeApproveEmail } from "@/email/ApproveEmail"
import { logError } from "@/lib/log"
import { hintOf } from "@/lib/validation/databaseErrors"
import { editLockProblem } from "@/lib/editLock"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

// The admin only supplies the two free-text segments. The greeting, the
// account-creation link, its instruction line and the validity notice are all
// composed server-side so the link can never be edited away.
const approveBodySchema = z.object({
  intro: z.string().max(5000),
  outro: z.string().max(5000),
})

export async function POST(req: NextRequest, context: RouteContext) {
  const { denied, adminMemberId } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  try {
    const { memberId } = await context.params
    const { intro, outro } = approveBodySchema.parse(await req.json())

    const lockProblem = await editLockProblem(memberId, adminMemberId)
    if (lockProblem) {
      return NextResponse.json({ error: lockProblem }, { status: 423 })
    }

    const token = createRandomString(64)
    const result = await approveMemberApplication(memberId, token)
    if (!result) {
      return NextResponse.json(
        { error: "join request not found or approval failed" },
        { status: 404 }
      )
    }

    const createAccountLink = buildUrl("create-account", { token })
    // Backstop: never send an approval mail without a usable link.
    if (!createAccountLink) {
      return NextResponse.json(
        { error: "join request could not be approved" },
        { status: 500 }
      )
    }

    // Validity is re-derived at send time so it always reflects the current
    // max_catalog setting, even if it changed since the page was rendered.
    const validityMinutes = await getMaxCatalogInterval(
      "members",
      "create_account"
    )
    const validity = formatDuration(validityMinutes)

    const body = composeApproveEmail({
      intro,
      outro,
      link: createAccountLink,
      validity,
    })

    const subject = "your join request has been approved"
    sendMail(result.email, { subject, body, footer })

    return NextResponse.json({ success: true })
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { error: "invalid approval message" },
        { status: 400 }
      )
    }
    logError(e)
    // an admin may read the database's own text; the hint names the value the
    // panel marks. the join form requires a web link, so this means a bug
    const fields =
      hintOf(e) === "no approval without web_link" ? ["webLink"] : undefined
    return NextResponse.json(
      {
        error:
          e instanceof Error ? e.message : "join request could not be approved",
        ...(fields && { fields }),
      },
      { status: 500 }
    )
  }
}
