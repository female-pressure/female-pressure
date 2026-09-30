"use server"

import { CreateAccountLinkEmail } from "@/email/CreateAccountLinkEmail"
import { RevokeApprovalEmail } from "@/email/RevokeApprovalEmail"
import { auth, AuthenticationError } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { canRevokeApproval } from "@/lib/auth-plugin"
import { sendMail } from "@/lib/email"
import { createRandomString } from "@/lib/auth"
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
  | { ok: true }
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
  // no session is an answer the browser can act on (go to login); a thrown
  // error would not reach it in a production build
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
    const token = createRandomString(64)
    const account_until = await resetCreateAccountHash(email, token)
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

    sendMail(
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

// Revoke an approval sent by mistake: deletes the pending (approved, no account
// yet) member and emails them a correction. Rare, destructive, and gated to
// admin/superadmin - approval admins cannot call it. Returns a result object so
// expected outcomes (no reason, already used) surface to the UI as messages
// rather than thrown errors.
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

  // the authorization checks above throw or return on their own; from here on
  // anything that fails is a database or mail failure, and the result object
  // already has a slot for saying so.
  try {
    const member = await deleteApprovedMember(memberId)
    if (!member) {
      return {
        ok: false,
        error:
          "this approval can no longer be revoked, the approved member may have already created their account",
      }
    }

    sendMail(
      member.email,
      RevokeApprovalEmail(member.first_name ?? "", trimmedReason)
    )
    return { ok: true }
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
