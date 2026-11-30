import { NextResponse, NextRequest } from "next/server"
import {
  hasOldLogin,
  resetLegacyPassword,
  verifyOldLoginMember,
} from "@/db/models/authModel"
import { unlockAllRecordsOfAdmin } from "@/db/models/memberModel"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { logError } from "@/lib/log"
import { countFailure, isFailureLimited } from "@/lib/rateLimit"
import { decodeMemberToken } from "@/lib/verifyToken"

const text = (value: unknown) => (typeof value === "string" ? value : "")

const fail = (code: string, status: number) =>
  NextResponse.json({ errors: [code] }, { status })

// without a password: step 1, the old username only. with one: step 2, which
// repeats every check of step 1
export async function POST(req: NextRequest) {
  try {
    const data = (await req.json().catch(() => null)) ?? {}
    const token = text(data.token)
    const oldLogin = text(data.oldLogin)

    const memberId = decodeMemberToken(token, "old_login_reset_password")
    // invalid, expired, or her email is verified by now
    if (!memberId || !(await hasOldLogin(memberId))) {
      return fail("invalid-token", 400)
    }

    if (isFailureLimited(req.headers, "oldLogin", memberId)) {
      return fail("too-many-requests", 429)
    }

    if ((await verifyOldLoginMember(memberId, oldLogin)).length !== 1) {
      countFailure(req.headers, "oldLogin", memberId)
      return fail("username-not-found", 404)
    }

    if (data.password === undefined) {
      return NextResponse.json({ nextStep: "password" })
    }

    if (data.gdprConsent !== true) {
      return fail("gdpr-consent-missing", 400)
    }
    const password = text(data.password)
    if (password.length < 8) {
      return fail("password-too-short", 400)
    }

    if (!(await resetLegacyPassword(memberId, oldLogin, token, password))) {
      return fail("invalid-token", 400)
    }

    // as after a regular reset
    await unlockAllRecordsOfAdmin(memberId).catch(logError)
    await deleteAllSessionsForMember(memberId)

    return NextResponse.json({ nextState: "success" })
  } catch (error) {
    logError(error)
    return fail("internal-server-error", 500)
  }
}
