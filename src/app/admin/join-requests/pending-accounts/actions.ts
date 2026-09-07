"use server"

import { CreateAccountLinkEmail } from "@/email/CreateAccountLinkEmail"
import { RevokeApprovalEmail } from "@/email/RevokeApprovalEmail"
import { auth, AuthenticationError } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { canRevokeApproval } from "@/lib/auth-plugin"
import { sendMail } from "@/lib/email"
import { createRandomString } from "@/lib/auth"
import { DataBaseError } from "@/db/db"
import {
  deleteApprovedMember,
  resetCreateAccountHash,
} from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

type RevokeApprovalResult = { ok: true } | { ok: false; error: string }

export async function resendCreateAccountLink(
  email: string,
  greetingName: string
) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    throw new AuthenticationError()
  }

  const token = createRandomString(64)
  const account_until = await resetCreateAccountHash(email, token)
  if (account_until === null) {
    throw new DataBaseError("could not set a new create-account-hash")
  }
  const createAccountLink = buildUrl("create-account", { token })
  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "create_account")
  )

  sendMail(
    email,
    CreateAccountLinkEmail(greetingName, createAccountLink, linkValidity)
  )
  return account_until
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
    throw new AuthenticationError()
  }
  if (!canRevokeApproval(session.user.role)) {
    return { ok: false, error: "you are not authorized to revoke approvals" }
  }

  const trimmedReason = reason.trim()
  if (!trimmedReason) {
    return { ok: false, error: "please give a reason for the revocation" }
  }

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
    return { ok: false, error: genericDatabaseError(error) }
  }
}
