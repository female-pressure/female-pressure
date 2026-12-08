/*
 * account-links.sh calls this for an approved member whose create-account link
 * expires soon. Only one reminder per member: the new link, the log entry and
 * the mail go together, and a failed send rolls back, so the old link keeps
 * working and the next run tries again.
 */
import { NextRequest, NextResponse } from "next/server"

import { CreateAccountReminderEmail } from "@/email/CreateAccountReminderEmail"
import { renewAccountLinkForReminder } from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { withTransaction } from "@/db/db"
import { buildUrl } from "@/lib/app"
import { createLinkToken } from "@/lib/linkToken"
import { sendMail } from "@/lib/email"
import { formatDuration } from "@/lib/timeFormat"
import { logError } from "@/lib/log"
import {
  isMemberId,
  noteInMaintenanceLog,
  secretMatches,
} from "@/lib/maintenance"

export async function POST(req: NextRequest) {
  if (!secretMatches(req.headers.get("x-maintenance-secret"))) {
    return NextResponse.json({ errors: ["unauthorized"] }, { status: 401 })
  }

  try {
    const data: { member_id?: unknown; log?: unknown } = await req.json()
    const memberId = data.member_id

    if (!isMemberId(memberId)) {
      return NextResponse.json(
        { errors: ["member-id-missing"] },
        { status: 400 }
      )
    }

    const validity = formatDuration(
      await getMaxCatalogInterval("members", "create_account")
    )

    const sent = await withTransaction(async (client) => {
      const { link: token, hash } = createLinkToken(memberId)
      const recipient = await renewAccountLinkForReminder(
        client,
        memberId,
        hash
      )
      if (!recipient) {
        return false
      }
      await sendMail(
        recipient.email,
        CreateAccountReminderEmail(
          recipient.greeting_name ?? "",
          buildUrl("create-account", { token }),
          validity
        )
      )
      return true
    })

    if (!sent) {
      await noteInMaintenanceLog(
        data.log,
        "create_account_reminder: member not found or not due, nothing sent"
      )
      return NextResponse.json({ errors: ["no-reminder-due"] }, { status: 404 })
    }

    return new NextResponse(null, { status: 204 })
  } catch (e) {
    logError(e)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}
