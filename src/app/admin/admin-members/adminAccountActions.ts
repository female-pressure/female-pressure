"use server"

import type { Member } from "@/interfaces/Member"
import type FormError from "@/interfaces/FormError"
import { requireSuperadmin, requireSuperadminSession } from "@/lib/auth-server"
import { MemberNotFoundError } from "@/db/db"
import {
  memberDeletedDuringEditError,
  memberAlreadyDeletedError,
} from "@/lib/validation/errorMessages"
import {
  BlockedUntilError,
  getSlugPreview,
  memberExists,
  setDisplayName,
} from "@/db/models/nameModel"
import {
  deleteMember,
  fetchAdminMemberById,
  getMemberNotifyAddress,
  getMemberStatus,
  unlockAllRecordsOfAdmin,
  updateMember,
} from "@/db/models/memberModel"
import {
  deleteInvitedMember,
  reissueInviteToken,
} from "@/db/models/memberApplicationModel"
import { sendMail } from "@/lib/email"
import { InviteRevokedEmail } from "@/email/InviteRevokedEmail"
import { LoggedOutEmail } from "@/email/LoggedOutEmail"
import { InviteAdminOnlyEmail } from "@/email/InviteAdminOnlyEmail"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { createRandomString } from "@/lib/auth"
import { encodeToken } from "@/lib/verifyToken"
import { buildUrl } from "@/lib/app"
import { canBeMadeAdmin, isMemberEditable } from "@/lib/memberStatus"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { withLegacyConsentBypass } from "@/db/legacyConsent"
import {
  displayNameValidator,
  slugCountValidator,
  slugValidator,
} from "@/lib/validation/validators"
import { logError } from "@/lib/log"
import {
  adminErrorMessage,
  databaseErrorResult,
  hintOf,
  outlinedFields,
  slugWaitHint,
} from "@/lib/validation/databaseErrors"
import { editLockProblem } from "@/lib/editLock"

async function superadminWriteProblem(
  memberId: string
): Promise<{ error: string; lockLost?: true } | null> {
  const { problem, session } = await requireSuperadminSession()
  if (problem) {
    return { error: problem }
  }
  const lockProblem = await editLockProblem(
    memberId,
    String(session.user.memberId)
  )
  return lockProblem ? { error: lockProblem, lockLost: true } : null
}

// what the other writes get back: the refusal, marked when it is the lock
interface AdminWriteResult {
  success: boolean
  error?: string
  lockLost?: boolean
}

// what the display name, slug and admin status forms get back. on success it
// carries the member as stored now, so the panel shows the change at once.
interface AdminAccountSaveResult {
  success: boolean
  error?: string
  lockLost?: boolean
  errors?: FormError
  member?: Member
}

export async function updateDisplayNameAsAdmin(
  memberId: string,
  displayName: string
): Promise<AdminAccountSaveResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const status = await getMemberStatus(memberId)
  if (status === null) {
    return { success: false, error: memberDeletedDuringEditError }
  }
  if (!isMemberEditable(status)) {
    return {
      success: false,
      error: "this member's status does not allow editing the display name",
    }
  }

  const parsed = displayNameValidator.safeParse(displayName)
  if (!parsed.success) {
    return {
      success: false,
      errors: {
        displayName: [
          parsed.error.issues[0]?.message ?? "invalid display name",
        ],
      },
    }
  }

  let result
  try {
    result = await withLegacyConsentBypass(memberId, (client) =>
      setDisplayName(memberId, parsed.data, client)
    )
  } catch (error) {
    // the database refused what the pre-check let through: its own text for
    // the admin, and the display name marked
    return {
      success: false,
      error: adminErrorMessage(error, "display name could not be updated"),
      errors: outlinedFields(error instanceof Error ? [error] : [], {
        displayName: displayNameValidator,
      }),
    }
  }
  if (result.isErr()) {
    if (result.error instanceof MemberNotFoundError) {
      return { success: false, error: memberDeletedDuringEditError }
    }
    // a block is expected, not a failure: the admin clears it via the
    // max_catalog interval procedure shown next to the field
    if (result.error instanceof BlockedUntilError) {
      return { success: false, errors: { displayName: [result.error.message] } }
    }
    return { success: false, error: "display name could not be updated" }
  }

  return { success: true, member: await fetchAdminMemberById(memberId) }
}

export async function previewSlugAsAdmin(
  memberId: string,
  displayName: string
) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { slug: "", notice: null, error: null, displayNameError: null }
  }

  // the member may have deleted their profile mid-edit; surface that as a flash
  // (error) rather than a silently empty preview or an inline notice
  if (!(await memberExists(memberId))) {
    return {
      slug: "",
      notice: null,
      error: memberDeletedDuringEditError,
      displayNameError: null,
    }
  }

  const [slug, blockedUntil, slugCount] = await getSlugPreview(
    memberId,
    displayName.trim()
  )
  if (blockedUntil && new Date(blockedUntil) > new Date()) {
    return {
      slug,
      notice: null,
      error: null,
      displayNameError: new BlockedUntilError(blockedUntil).message,
    }
  }
  const notice =
    slugCount !== null
      ? "this display name produces a profile url that's already taken, so a number is appended to keep it unique."
      : null
  return { slug, notice, error: null, displayNameError: null }
}

export async function updateMemberSlugAsAdmin(
  memberId: string,
  slugRaw: string,
  slugCount: string
): Promise<AdminAccountSaveResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const status = await getMemberStatus(memberId)
  if (status === null) {
    return { success: false, error: memberDeletedDuringEditError }
  }
  if (!isMemberEditable(status)) {
    return {
      success: false,
      errors: {
        slug: ["this member's status does not allow editing the slug"],
      },
    }
  }

  // the client sanitizer only strips disallowed characters, so enforce the
  // structural rules here: no leading/trailing dash, no consecutive dashes
  const parsedSlug = slugValidator.safeParse(slugRaw)
  if (!parsedSlug.success) {
    return {
      success: false,
      errors: {
        slugRaw: [parsedSlug.error.issues[0]?.message ?? "invalid slug"],
      },
    }
  }

  const parsedCount = slugCountValidator.safeParse(slugCount)
  if (!parsedCount.success) {
    return {
      success: false,
      errors: {
        slugCnt: [parsedCount.error.issues[0]?.message ?? "invalid slug count"],
      },
    }
  }
  const count = parsedCount.data

  // wrapped so a legacy member's slug write passes the gdpr edit constraint.
  // the slug-cooldown trigger can still fire inside the transaction, which then
  // rolls back the consent flip and rethrows; the admin clears that with the
  // max_catalog slug_update procedure, as for a rename
  try {
    const result = await withLegacyConsentBypass(memberId, (client) =>
      updateMember(memberId, { slugRaw, slugCnt: count }, client)
    )
    if (result === 0) {
      return { success: false, error: memberDeletedDuringEditError }
    }
    if (!result) {
      return { success: false, error: "slug could not be updated" }
    }
  } catch (error) {
    if (hintOf(error) === slugWaitHint) {
      return {
        success: false,
        errors: {
          slug: [
            "the slug update is currently blocked. see instructions on the right how to proceed.",
          ],
        },
      }
    }
    return {
      success: false,
      error: adminErrorMessage(error, "slug could not be updated"),
    }
  }
  return { success: true, member: await fetchAdminMemberById(memberId) }
}

export async function updateAdminStatusAsAdmin(
  memberId: string,
  adminStatus: string | null
): Promise<AdminAccountSaveResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const status = await getMemberStatus(memberId)
  if (status === null) {
    return { success: false, error: memberDeletedDuringEditError }
  }
  if (!canBeMadeAdmin(status)) {
    return {
      success: false,
      error: "this member can't be given an admin role",
    }
  }

  let result
  try {
    result = await withLegacyConsentBypass(memberId, (client) =>
      updateMember(memberId, { adminStatus }, client)
    )
  } catch (error) {
    return {
      success: false,
      error: adminErrorMessage(error, "admin status could not be saved"),
    }
  }
  if (result === 0) {
    return { success: false, error: memberDeletedDuringEditError }
  }
  if (!result) {
    return { success: false, error: "admin status could not be saved" }
  }
  return { success: true, member: await fetchAdminMemberById(memberId) }
}

export async function updateMemberCommentAsAdmin(
  memberId: string,
  comment: string
): Promise<AdminWriteResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  try {
    const result = await withLegacyConsentBypass(memberId, (client) =>
      updateMember(memberId, { comment }, client)
    )
    if (result === 0) {
      return { success: false, error: memberDeletedDuringEditError }
    }
    if (!result) {
      return { success: false, error: "comment could not be saved" }
    }
    return { success: true }
  } catch (error) {
    // the field says which code to quote, so the reference is appended to our
    // own wording rather than replacing it with the generic message
    const { reference } = databaseErrorResult(error)
    return {
      success: false,
      error: `comment could not be saved [code ${reference}]`,
    }
  }
}

export async function deleteMemberAsAdmin(
  memberId: string
): Promise<AdminWriteResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const status = await getMemberStatus(memberId)
  if (status === null) {
    return { success: false, error: memberAlreadyDeletedError }
  }
  if (!isMemberEditable(status)) {
    return {
      success: false,
      error:
        "this member can't be deleted here. applicants and approved members are removed in the join-requests section.",
    }
  }

  let result
  try {
    await deleteAllSessionsForMember(memberId)
    result = await deleteMember(memberId)
  } catch (error) {
    return {
      success: false,
      error: adminErrorMessage(error, "member could not be deleted"),
    }
  }
  if (result === 0) {
    // the member vanished between the pre-confirmation existence check and this
    // delete (they removed their own profile in that window)
    return { success: false, error: memberAlreadyDeletedError }
  }
  if (!result) {
    return { success: false, error: "member could not be deleted" }
  }
  return { success: true }
}

/*
 * Ends every session of one member [superadmin only], for accounts whose owner
 * cannot act on their own any more. A member who can still log in has the
 * better tool: changing her password revokes every other session. The password
 * stays valid.
 */
export async function logOutMemberAsAdmin(
  memberId: string,
  notify = false
): Promise<{
  success: boolean
  count?: number
  notifiedAt?: string | null
  self?: boolean
  error?: string
  lockLost?: boolean
}> {
  const { problem, session } = await requireSuperadminSession()
  if (problem) {
    return { success: false, error: problem }
  }
  const lockProblem = await editLockProblem(
    memberId,
    String(session.user.memberId)
  )
  if (lockProblem) {
    return { success: false, error: lockProblem, lockLost: true }
  }

  // read before the delete: nothing here depends on the sessions, but the
  // address is worth having in hand before anything is destroyed
  const member = notify ? await getMemberNotifyAddress(memberId) : null

  // with every session gone nothing would release the locks she holds as an
  // admin; a failure only leaves them to expire, so it does not stop the rest
  await unlockAllRecordsOfAdmin(memberId).catch(logError)

  const count = await deleteAllSessionsForMember(memberId)

  if (notify && member?.email) {
    // the send must not fail the action: the sessions are already gone, and a
    // bounce from a stale email_tobe comes back to machine@ hours later anyway
    sendMail(member.email, LoggedOutEmail(member.greeting_name ?? ""))
  }

  return {
    success: true,
    count,
    notifiedAt: notify ? (member?.email ?? null) : undefined,
    // a superadmin can do this to her own account, deleting the session this
    // request runs on. the caller has to leave the admin area with a full page
    // load: anything that stays on this route first hits AdminGate without a
    // session and gets the forbidden page
    self: String(session.user.memberId) === String(memberId),
  }
}

// Revokes a pending admin_only invite [superadmin only]: deletes the invited
// row and mails the invitee. Mirrors revokeApproval for pending accounts.
export async function revokeInvite(
  memberId: string
): Promise<AdminWriteResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const member = await deleteInvitedMember(memberId)
  if (!member) {
    return {
      success: false,
      error:
        "this invite can no longer be revoked; the member may have already completed onboarding",
    }
  }

  if (member.email) {
    sendMail(member.email, InviteRevokedEmail(member.first_name ?? ""))
  }

  return { success: true }
}

/*
 * A fresh invite link for an invitee who never clicked the first one: same
 * token, template and validity text as invite-admin-only/actions.ts. The
 * trigger re-stamps email_verify_until when the hash changes.
 */
export async function resendInvite(
  memberId: string
): Promise<AdminWriteResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const randomString = createRandomString(64)
  const member = await reissueInviteToken(memberId, randomString)
  if (!member) {
    return {
      success: false,
      error:
        "this invite can no longer be resent; the invitee may have already opened the link or completed onboarding",
    }
  }
  if (!member.email) {
    return { success: false, error: "no email address on this invite" }
  }

  const token = encodeToken({ randomString, memberId })
  const inviteLink = buildUrl(`member/verify-email-redeem/${token}`)
  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "invite_verify")
  )

  try {
    await sendMail(
      member.email,
      InviteAdminOnlyEmail(member.first_name ?? "", inviteLink, linkValidity)
    )
  } catch (error: unknown) {
    logError(error)
    return {
      success: false,
      error: "the new link was created but the email could not be sent",
    }
  }

  return { success: true }
}

/*
 * Existence check before the delete confirmation, so a member who already
 * removed her own profile is reported instead of confirmed.
 */
export async function checkMemberExistsAsAdmin(memberId: string) {
  const authError = await requireSuperadmin()
  if (authError) {
    // not authorized to see member state; let the guarded delete action be the
    // gate and proceed as if the member exists
    return { exists: true, error: null }
  }
  const exists = await memberExists(memberId)
  return { exists, error: exists ? null : memberAlreadyDeletedError }
}
