/*
 * maintenance.sh calls this when a create-account link has expired, so the mail
 * comes from the same templates as every other one instead of being written a
 * second time in bash.
 *
 * Apache proxies everything to node, so the route is reachable from the public
 * internet and fails closed: nothing at all without MAINTENANCE_SECRET, and
 * the caller names only a member_id (and optionally its log file) — the member
 * is looked up here, and anyone but an approved member with an expired
 * account_until gets no mail.
 * The row is deleted only after the mail went out, so a failed send is
 * retried on the next run. A failed delete is noted in the caller's log.
 */
import { NextRequest, NextResponse } from "next/server"
import { timingSafeEqual } from "crypto"
import { appendFile, stat } from "fs/promises"
import { isAbsolute } from "path"

import { CreateAccountExpiredEmail } from "@/email/CreateAccountExpiredEmail"
import {
  deleteExpiredAccount,
  getExpiredAccountRecipient,
} from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { buildUrl } from "@/lib/app"
import { sendMail } from "@/lib/email"
import { formatDuration } from "@/lib/timeFormat"
import { logError } from "@/lib/log"

// Compares in constant time. Differing lengths short-circuit, which leaks the
// length of a random 32-byte secret and nothing else.
function secretMatches(given: string | null): boolean {
  const expected = process.env.MAINTENANCE_SECRET
  if (!expected || !given) {
    return false
  }
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

// Appends to maintenance.sh's log if the path is absolute and the file exists.
async function noteInMaintenanceLog(logPath: unknown, line: string) {
  if (typeof logPath !== "string" || !isAbsolute(logPath)) {
    return
  }
  try {
    if ((await stat(logPath)).isFile()) {
      await appendFile(logPath, `${line}\n`)
    }
  } catch (e) {
    logError(e)
  }
}

export async function POST(req: NextRequest) {
  if (!secretMatches(req.headers.get("x-maintenance-secret"))) {
    return NextResponse.json({ errors: ["unauthorized"] }, { status: 401 })
  }

  try {
    const data: { member_id?: unknown; log?: unknown } = await req.json()
    const memberId = data.member_id

    if (
      typeof memberId !== "number" ||
      !Number.isInteger(memberId) ||
      memberId < 1
    ) {
      return NextResponse.json(
        { errors: ["member-id-missing"] },
        { status: 400 }
      )
    }

    const recipient = await getExpiredAccountRecipient(memberId)

    if (!recipient) {
      await noteInMaintenanceLog(
        data.log,
        "create_account_expired: member not found or not expired, nothing sent or deleted"
      )
      return NextResponse.json(
        { errors: ["not-an-expired-account"] },
        { status: 404 }
      )
    }

    const validity = await getMaxCatalogInterval("members", "create_account")

    await sendMail(
      recipient.email,
      CreateAccountExpiredEmail(
        recipient.greeting_name ?? "",
        buildUrl("join"),
        formatDuration(validity)
      )
    )

    // the mail is out; a failed delete is retried with the next run's mail
    let deleted = 0
    try {
      deleted = await deleteExpiredAccount(memberId)
    } catch (e) {
      logError(e)
    }
    if (deleted === 0) {
      await noteInMaintenanceLog(
        data.log,
        "create_account_expired: mail sent, row not deleted"
      )
      return NextResponse.json({ errors: ["delete-failed"] }, { status: 500 })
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
