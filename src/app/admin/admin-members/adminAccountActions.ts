"use server"

import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"
import type FormError from "@/interfaces/FormError"
import type SlugPreview from "@/interfaces/SlugPreview"
import { requireSuperadmin, requireSuperadminSession } from "@/lib/auth-server"
import { MemberNotFoundError } from "@/db/db"
import {
  memberDeletedDuringEditError,
  memberAlreadyDeletedError,
} from "@/lib/validation/errorMessages"
import {
  AliasNameError,
  BlockedUntilError,
  getSlugPreview,
  isMemberAlias,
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
import { trySendMail } from "@/lib/trySendMail"
import type UnsentMail from "@/interfaces/UnsentMail"
import { InviteRevokedEmail } from "@/email/InviteRevokedEmail"
import { LoggedOutEmail } from "@/email/LoggedOutEmail"
import { InviteAdminOnlyEmail } from "@/email/InviteAdminOnlyEmail"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { createLinkToken } from "@/lib/linkToken"
import { buildUrl } from "@/lib/app"
import { canBeMadeAdmin, isMemberEditable } from "@/lib/memberStatus"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { withLegacyConsentBypass } from "@/db/legacyConsent"
import { displayNameValidator } from "@/lib/validation/validators"
import { adminCommentSchema, slugSchema } from "@/lib/validation/schemas"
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

// on success it carries the stored member, so the panel shows the change at once
interface AdminAccountSaveResult {
  success: boolean
  error?: string
  lockLost?: boolean
  errors?: FormError
  member?: AdminMemberDetail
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
    if (
      result.error instanceof BlockedUntilError ||
      result.error instanceof AliasNameError
    ) {
      return { success: false, errors: { displayName: [result.error.message] } }
    }
    return { success: false, error: "display name could not be updated" }
  }

  return { success: true, member: await fetchAdminMemberById(memberId) }
}

export async function previewSlugAsAdmin(
  memberId: string,
  displayName: string
): Promise<SlugPreview> {
  const authError = await requireSuperadmin()
  if (authError) {
    return { slug: "", notice: null, error: authError, displayNameError: null }
  }

  // the member may have deleted her profile mid-edit: a flash, not a silently
  // empty preview
  if (!(await memberExists(memberId))) {
    return {
      slug: "",
      notice: null,
      error: memberDeletedDuringEditError,
      displayNameError: null,
    }
  }

  if (await isMemberAlias(memberId, displayName)) {
    return {
      slug: "",
      notice: null,
      error: null,
      displayNameError: new AliasNameError().message,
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

  const parsed = slugSchema.safeParse({ slugRaw, slugCnt: slugCount })
  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten((i) => i.message).fieldErrors,
    }
  }
  const { slugCnt: count } = parsed.data

  try {
    const result = await withLegacyConsentBypass(memberId, (client) =>
      updateMember(
        memberId,
        { slugRaw: parsed.data.slugRaw, slugCnt: count },
        client
      )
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
  const parsed = adminCommentSchema.safeParse(comment)
  if (!parsed.success) {
    return {
      success: false,
      error: `comment could not be saved: ${parsed.error.issues[0].message}`,
    }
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
    // our own wording with the code, then the database's own text
    const { reference } = databaseErrorResult(error)
    return {
      success: false,
      error: `comment could not be saved [code ${reference}]${
        error instanceof Error ? `\n${error.message}` : ""
      }`,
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
    // she deleted her own profile after the pre-confirmation check
    return { success: false, error: memberAlreadyDeletedError }
  }
  if (!result) {
    return { success: false, error: "member could not be deleted" }
  }
  return { success: true }
}

// for an owner who can't act any more; one who can log in should change her
// password instead, which ends her other sessions. the password stays valid
export async function logOutMemberAsAdmin(
  memberId: string,
  notify = false
): Promise<{
  success: boolean
  count?: number
  notifiedAt?: string | null
  emailFailed?: boolean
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

  // read first, so the address is in hand before anything is destroyed
  const member = notify ? await getMemberNotifyAddress(memberId) : null

  // with every session gone nothing would release the locks she holds as an
  // admin; a failure only leaves them to expire, so it does not stop the rest
  await unlockAllRecordsOfAdmin(memberId).catch(logError)

  const count = await deleteAllSessionsForMember(memberId)

  // the send must not fail the action: the sessions are already gone
  const unsentMail =
    notify && member?.email
      ? await trySendMail(
          member.email,
          LoggedOutEmail(member.greeting_name ?? "")
        )
      : undefined

  return {
    success: true,
    count,
    notifiedAt: notify ? (member?.email ?? null) : undefined,
    emailFailed: !!unsentMail,
    // this request's own session can be among them: the caller must leave with
    // a full page load, or AdminGate shows the forbidden page
    self: String(session.user.memberId) === String(memberId),
  }
}

// deletes a pending invite's row and mails the invitee, like revokeApproval
export async function revokeInvite(
  memberId: string
): Promise<AdminWriteResult & { unsentMail?: UnsentMail }> {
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

  const unsentMail = member.email
    ? await trySendMail(
        member.email,
        InviteRevokedEmail(member.first_name ?? "")
      )
    : undefined

  return { success: true, unsentMail }
}

// same token, template and validity text as the first invite; a trigger
// re-stamps email_verify_until when the hash changes
export async function resendInvite(
  memberId: string
): Promise<AdminWriteResult> {
  const problem = await superadminWriteProblem(memberId)
  if (problem) {
    return { success: false, ...problem }
  }

  const { link: token, hash } = createLinkToken(memberId)
  const member = await reissueInviteToken(memberId, hash)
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

// so a member who already removed her own profile is reported, not confirmed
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
