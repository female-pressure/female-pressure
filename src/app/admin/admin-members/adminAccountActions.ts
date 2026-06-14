"use server"

import { requireSuperadmin } from "@/lib/auth-server"
import {
  BlockedUntilError,
  getSlugPreview,
  setDisplayName,
} from "@/db/models/nameModel"
import { deleteMember, updateMember } from "@/db/models/memberModel"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { withLegacyConsentBypass } from "@/db/legacyConsent"
import { displayNameValidator } from "@/lib/validation/validators"

const slugRawPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export async function updateDisplayNameAsAdmin(
  memberId: string,
  displayName: string
) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { success: false, error: authError }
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

  const result = await withLegacyConsentBypass(memberId, (client) =>
    setDisplayName(memberId, parsed.data, client)
  )
  if (result.isErr()) {
    // a block is expected, not a failure: the admin clears it via the
    // max_catalog interval procedure shown next to the field
    if (result.error instanceof BlockedUntilError) {
      return { success: false, errors: { displayName: [result.error.message] } }
    }
    return { success: false, error: "display name could not be updated" }
  }

  return { success: true, profile: result.value }
}

// informational only — the block is enforced at save time, so the preview
// ignores block_until and just reports the resulting slug
export async function previewSlugAsAdmin(
  memberId: string,
  displayName: string
) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { slug: "", notice: null }
  }

  const [slug, , slugCount] = await getSlugPreview(memberId, displayName.trim())
  const notice =
    slugCount !== null
      ? "this display name produces a profile url that's already taken, so a number is appended to keep it unique."
      : null
  return { slug, notice }
}

export async function updateMemberSlugAsAdmin(
  memberId: string,
  slugRaw: string,
  slugCount: string
) {
  const formError = "there were some errors with your form"

  const authError = await requireSuperadmin()
  if (authError) {
    return { success: false, error: authError }
  }

  // the client sanitizer only strips disallowed characters, so enforce the
  // structural rules here: no leading/trailing dash, no consecutive dashes
  if (!slugRawPattern.test(slugRaw)) {
    return {
      success: false,
      error: formError,
      errors: {
        slug_raw: [
          "allowed characters are lowercase letters, digits and single dashes, not at the start or end.",
        ],
      },
    }
  }

  const trimmedCount = slugCount.trim().toLowerCase()
  const count =
    trimmedCount === "" || trimmedCount === "null" ? null : Number(trimmedCount)
  if (count !== null && !Number.isInteger(count)) {
    return {
      success: false,
      error: formError,
      errors: { slug_cnt: ["slug_count must be a whole number or empty."] },
    }
  }

  // wrapped so a not-yet-consented legacy member's slug write passes the gdpr
  // edit constraint. the slug-cooldown trigger is separate and can still fire
  // inside the transaction; withTransaction rolls back (undoing the consent
  // flip) and rethrows, so the catch below still surfaces it. the admin clears
  // it with the max_catalog slug_update procedure, same as a rename.
  try {
    const result = await withLegacyConsentBypass(memberId, (client) =>
      updateMember(memberId, { slug_raw: slugRaw, slug_cnt: count }, client)
    )
    if (!result) {
      return { success: false, error: "slug could not be updated" }
    }
  } catch (error) {
    // the slug-cooldown trigger raises a message shaped like: no update of slug
    // to "x" possible, term to wait (6 mons) since last slug update (...) not
    // kept. match its distinctive phrases so other db failures aren't mislabeled
    const blocked =
      error instanceof Error &&
      /no update of slug|term to wait|last slug update/i.test(error.message)
    if (blocked) {
      return {
        success: false,
        error: formError,
        errors: {
          slug: [
            "the slug update is currently blocked. see instructions on the right how to proceed.",
          ],
        },
      }
    }
    return { success: false, error: "slug could not be updated" }
  }
  return { success: true }
}

export async function updateAdminStatusAsAdmin(
  memberId: string,
  adminStatus: string | null
) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { success: false, error: authError }
  }

  const result = await withLegacyConsentBypass(memberId, (client) =>
    updateMember(memberId, { admin_status: adminStatus }, client)
  )
  if (!result) {
    return { success: false, error: "admin status could not be saved" }
  }
  return { success: true }
}

export async function updateMemberCommentAsAdmin(
  memberId: string,
  comment: string
) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { success: false, error: authError }
  }

  const result = await withLegacyConsentBypass(memberId, (client) =>
    updateMember(memberId, { comment }, client)
  )
  if (!result) {
    return { success: false, error: "comment could not be saved" }
  }
  return { success: true }
}

export async function deleteMemberAsAdmin(memberId: string) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { success: false, error: authError }
  }

  await deleteAllSessionsForMember(memberId)
  const result = await deleteMember(memberId)
  if (!result) {
    return { success: false, error: "member could not be deleted" }
  }
  return { success: true }
}
