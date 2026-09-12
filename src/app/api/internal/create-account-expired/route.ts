/*
 * Called by maintenance.sh on the server when a create-account link has expired,
 * so that this one mail is composed from the same templates as every other one
 * instead of being written out a second time in bash.
 *
 * The route is reachable from the public internet - Apache proxies everything
 * through to the node process - so it fails closed. With MAINTENANCE_SECRET
 * unset it serves nothing at all, and the caller names only an address: the
 * member is looked up here, and anyone who is not an approved member with an
 * expired account_until gets no mail. The script calls this before it deletes
 * the row, so the record is still there.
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
