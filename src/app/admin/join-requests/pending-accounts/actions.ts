"use server"

import { CreateAccountLinkEmail } from "@/email/CreateAccountLinkEmail"
import { RevokeApprovalEmail } from "@/email/RevokeApprovalEmail"
import { auth, AuthenticationError } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { canRevokeApproval } from "@/lib/auth-plugin"
import { sendMail } from "@/lib/email"
import { trySendMail } from "@/lib/trySendMail"
import type UnsentMail from "@/interfaces/UnsentMail"
import { createLinkToken } from "@/lib/linkToken"
import {
  deleteApprovedMember,
  resetCreateAccountHash,
} from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { revokeReasonSchema } from "@/lib/validation/schemas"
import { editLockProblem } from "@/lib/editLock"
import { notLoggedInProblem } from "@/lib/sessionEnded"

type RevokeApprovalResult =
  | { ok: true; unsentMail?: UnsentMail }
  | { ok: false; error: string; lockLost?: true }

// a refused edit lock comes back as a result: a thrown message does not reach
// the browser in a production build
type ResendCreateAccountLinkResult =
  | { ok: true; account_until: Date }
  | { ok: false; error: string; lockLost?: true }

export async function resendCreateAccountLink(
  memberId: string,
  email: string,
  greetingName: string
): Promise<ResendCreateAccountLinkResult> {
  const session = await auth()
  // returned, not thrown: the browser must see it to go to login, and a thrown
  // error doesn't reach it in a production build
  if (!session?.user) {
    return { ok: false, error: notLoggedInProblem }
  }
  if (!session.user.isAdmin) {
    throw new AuthenticationError()
  }
  const lockProblem = await editLockProblem(
    memberId,
    String(session.user.memberId)
  )
  if (lockProblem) {
    return { ok: false, error: lockProblem, lockLost: true }
  }

  try {
    const { link: token, hash } = createLinkToken(memberId)
    const account_until = await resetCreateAccountHash(email, hash)
    if (account_until === null) {
      return {
        ok: false,
        error: "the link could not be sent, the account is no longer pending",
      }
    }
    const createAccountLink = buildUrl("create-account", { token })
    const linkValidity = formatDuration(
      await getMaxCatalogInterval("members", "create_account")
    )

    await sendMail(
      email,
      CreateAccountLinkEmail(greetingName, createAccountLink, linkValidity)
    )
    return { ok: true, account_until: account_until.account_until }
  } catch (error) {
    return {
      ok: false,
      error: adminErrorMessage(error, "the link could not be sent", false),
    }
  }
}

// undoes an approval sent by mistake: deletes the approved member (no account
// yet) and emails a correction. expected outcomes return as messages, not throws
export async function revokeApproval(
  memberId: string,
  reason: string
): Promise<RevokeApprovalResult> {
  const session = await auth()
  if (!session?.user?.memberId) {
    return { ok: false, error: notLoggedInProblem }
  }
  if (!canRevokeApproval(session.user.role)) {
    return { ok: false, error: "you are not authorized to revoke approvals" }
  }
  const lockProblem = await editLockProblem(memberId, session.user.memberId)
  if (lockProblem) {
    return { ok: false, error: lockProblem, lockLost: true }
  }

  const parsedReason = revokeReasonSchema.safeParse(reason)
  if (!parsedReason.success) {
    return { ok: false, error: parsedReason.error.issues[0].message }
  }
  const trimmedReason = parsedReason.data

  // from here on any failure is a database failure, reported through the result
  try {
    const member = await deleteApprovedMember(memberId)
    if (!member) {
      return {
        ok: false,
        error:
          "this approval can no longer be revoked, the approved member may have already created their account",
      }
    }

    const unsentMail = await trySendMail(
      member.email,
      RevokeApprovalEmail(member.first_name ?? "", trimmedReason)
    )
    return { ok: true, unsentMail }
  } catch (error) {
    return {
      ok: false,
      error: adminErrorMessage(
        error,
        "the approval could not be revoked",
        false
      ),
    }
  }
}
