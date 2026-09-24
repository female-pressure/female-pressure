/*
 * maintenance.sh calls this when a create-account link has expired, so the mail
 * comes from the same templates as every other one instead of being written a
 * second time in bash.
 *
 * Apache proxies everything to node, so the route is reachable from the public
 * internet and fails closed: nothing at all without MAINTENANCE_SECRET, and
 * the caller names only an address (and optionally its log file) — the member
 * is looked up here, and anyone but an approved member with an expired
 * account_until gets no mail.
 * The row is deleted only after the mail went out, so a failed send is
 * retried on the next run. A failed delete is noted in the caller's log.
 */
import { NextRequest, NextResponse } from "next/server"
import { timingSafeEqual } from "crypto"
import { appendFile, stat } from "fs/promises"
import { basename, isAbsolute } from "path"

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

// Appends to maintenance.sh's log, only if the path names an existing file
// called maintenance.log, so a leaked secret cannot write anywhere else.
async function noteInMaintenanceLog(logPath: unknown, line: string) {
  if (
    typeof logPath !== "string" ||
    !isAbsolute(logPath) ||
    basename(logPath) !== "maintenance.log"
  ) {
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
    const data: { email?: unknown; log?: unknown } = await req.json()
    const email = typeof data.email === "string" ? data.email.trim() : ""

    if (!email) {
      return NextResponse.json({ errors: ["email-missing"] }, { status: 400 })
    }

    const recipient = await getExpiredAccountRecipient(email)

    if (!recipient) {
      return NextResponse.json(
        { errors: ["not-an-expired-account"] },
        { status: 404 }
      )
    }

    const validity = await getMaxCatalogInterval("members", "create_account")

    await sendMail(
      email,
      CreateAccountExpiredEmail(
        recipient.greeting_name ?? "",
        buildUrl("join"),
        formatDuration(validity)
      )
    )

    // the mail is out; a failed delete is retried with the next run's mail
    try {
      await deleteExpiredAccount(email)
    } catch (e) {
      logError(e)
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
