import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

import footer from "@/email/footer"
import { requireAdminSection } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { createLinkToken } from "@/lib/linkToken"
import { trySendMail } from "@/lib/trySendMail"
import { approveMemberApplication } from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { composeApproveEmail } from "@/email/ApproveEmail"
import { adminErrorMessage, hintOf } from "@/lib/validation/databaseErrors"
import { approveMessageSchema } from "@/lib/validation/schemas"
import { editLockProblem } from "@/lib/editLock"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

// The admin supplies only the two free-text segments; the rest is composed
// here so the link can never be edited away.

export async function POST(req: NextRequest, context: RouteContext) {
  const { denied, adminMemberId } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  try {
    const { memberId } = await context.params
    const { intro, outro } = approveMessageSchema.parse(await req.json())

    const lockProblem = await editLockProblem(memberId, adminMemberId)
    if (lockProblem) {
      return NextResponse.json({ error: lockProblem }, { status: 423 })
    }

    const { link: token, hash } = createLinkToken(memberId)
    const result = await approveMemberApplication(memberId, hash)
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

    const subject = "one more step: create your female:pressure account"
    const unsentMail = await trySendMail(result.email, {
      subject,
      body,
      footer,
    })

    // not the mail itself: a new link is sent from pending accounts
    return NextResponse.json({ success: true, emailFailed: !!unsentMail })
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { error: e.issues[0]?.message ?? "invalid approval message" },
        { status: 400 }
      )
    }
    // the hint names the value the panel marks. the join form requires a web
    // link, so this means a bug
    const fields =
      hintOf(e) === "no approval without web_link" ? ["webLink"] : undefined
    return NextResponse.json(
      {
        error: adminErrorMessage(e, "join request could not be approved"),
        ...(fields && { fields }),
      },
      { status: 500 }
    )
  }
}
