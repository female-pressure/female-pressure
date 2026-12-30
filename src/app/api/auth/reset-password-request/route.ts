import { NextResponse, NextRequest } from "next/server"
import {
  createPasswordResetHash,
  findPossibleMemberByEmail,
} from "@/db/models/authModel"
import type { PossibleMember } from "@/db/models/authModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { buildUrl } from "@/lib/app"
import { createLinkToken } from "@/lib/linkToken"
import { trySendMail } from "@/lib/trySendMail"
import { cleanUpExpired, expiredLink } from "@/lib/expiredLinks"
import type { ExpiredLink } from "@/lib/expiredLinks"
import { isRateLimited } from "@/lib/rateLimit"
import { encodeMemberToken } from "@/lib/verifyToken"
import { formatDuration, formatTimeLeft } from "@/lib/timeFormat"
import ResetPasswordEmail from "@/email/ResetPassword"
import { CreateAccountExpiredEmail } from "@/email/CreateAccountExpiredEmail"
import {
  ApplicationExpiredEmail,
  ApplicationReviewEmail,
  CreateAccountFirstEmail,
  FinishApplicationEmail,
  InvitationExpiredEmail,
  LegacyResetEmail,
  NewAddressExpiredEmail,
  UseInvitationEmail,
  VerifyNewAddressEmail,
} from "@/email/ResetRequestEmails"
import type Email from "@/interfaces/Email"
import { logError } from "@/lib/log"

// every known address gets the same answer; the mail says what applies
export async function POST(req: NextRequest) {
  try {
    const data: { email: string } = await req.json()

    if (isRateLimited(req.headers, "reset", data.email)) {
      return NextResponse.json(
        { errors: ["too-many-requests"] },
        { status: 429 }
      )
    }

    const member = await findPossibleMemberByEmail(data.email)

    if (member === null) {
      return NextResponse.json({ errors: ["email-not-found"] }, { status: 404 })
    }

    // mail first, as the nightly job does: a failed send leaves the row for it
    const expired = expiredLink(member, data.email)
    const unsentMail = await trySendMail(
      data.email,
      expired
        ? await expiredMail(member, expired)
        : await reminderMail(member, data.email)
    )
    if (unsentMail) {
      return NextResponse.json({ errors: ["email-not-sent"] }, { status: 500 })
    }
    if (expired) {
      await cleanUpExpired(member, expired)
    }

    return NextResponse.json({ nextState: "success" })
  } catch (e) {
    logError(e)
    return NextResponse.json(
      { errors: ["internal-server-error"] },
      { status: 500 }
    )
  }
}

async function expiredMail(
  member: PossibleMember,
  expired: ExpiredLink
): Promise<Email> {
  const name = member.greeting_name ?? ""
  switch (expired) {
    case "application":
      return ApplicationExpiredEmail(name)
    case "invitation":
      return InvitationExpiredEmail(name)
    case "new-address":
      return NewAddressExpiredEmail(name)
    case "account":
      if (member.invited) {
        return InvitationExpiredEmail(name)
      }
      // the nightly job's mail
      return CreateAccountExpiredEmail(name, buildUrl("join"))
  }
}

async function reminderMail(
  member: PossibleMember,
  address: string
): Promise<Email> {
  const name = member.greeting_name ?? ""

  if (member.member_status === "applicant") {
    if (member.email_verified) {
      return ApplicationReviewEmail(name)
    }
    const timeLeft = formatTimeLeft(member.verify_seconds_left ?? 0)
    return member.invited
      ? UseInvitationEmail(name, timeLeft)
      : FinishApplicationEmail(name, timeLeft)
  }

  if (member.member_status === "approved") {
    return CreateAccountFirstEmail(
      name,
      formatTimeLeft(member.account_seconds_left ?? 0)
    )
  }

  if (member.old_login) {
    const validFor = await getMaxCatalogInterval(
      "members",
      "old_login_reset_password"
    )
    const oldLoginResetPasswordToken = encodeMemberToken(
      member.member_id,
      "old_login_reset_password",
      validFor
    )
    return LegacyResetEmail(
      name,
      buildUrl(`member/legacy-reset/${oldLoginResetPasswordToken}`),
      formatDuration(validFor)
    )
  }

  if (address === member.email_tobe && address !== member.email) {
    return VerifyNewAddressEmail(name)
  }

  const { link: resetPasswordToken, hash } = createLinkToken(member.member_id)
  const [resetRows, validityMinutes] = await Promise.all([
    createPasswordResetHash(address, hash),
    getMaxCatalogInterval("members", "pw_reset"),
  ])
  if (resetRows.length !== 1) {
    throw new Error(
      `password reset: ${resetRows.length} rows for member ${member.member_id}`
    )
  }
  return ResetPasswordEmail(
    resetRows[0].greeting_name ?? "",
    buildUrl("member/reset-password", { token: resetPasswordToken }),
    formatDuration(validityMinutes)
  )
}
