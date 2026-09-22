/*
 * maintenance.sh calls this when a create-account link has expired, so the mail
 * comes from the same templates as every other one instead of being written a
 * second time in bash.
 *
 * Apache proxies everything to node, so the route is reachable from the public
 * internet and fails closed: nothing at all without MAINTENANCE_SECRET, and
 * the caller names only an address — the member is looked up here, and anyone
 * but an approved member with an expired account_until gets no mail. The
 * script calls it before deleting the row, so the record is still there.
 */
import { NextRequest, NextResponse } from "next/server"
import { timingSafeEqual } from "crypto"

import { CreateAccountExpiredEmail } from "@/email/CreateAccountExpiredEmail"
import { getExpiredAccountRecipient } from "@/db/models/memberApplicationModel"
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

export async function POST(req: NextRequest) {
  if (!secretMatches(req.headers.get("x-maintenance-secret"))) {
    return NextResponse.json({ errors: ["unauthorized"] }, { status: 401 })
  }

  try {
    const data: { email?: unknown } = await req.json()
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

    return new NextResponse(null, { status: 204 })
  } catch (e) {
    logError(e)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}
