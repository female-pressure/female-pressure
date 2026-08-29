"use server"

import {
  isYearDeceasedValid,
  yearDeceasedError,
} from "@/lib/validation/validators"
import type { Member } from "@/interfaces/models/members"

import { describeDatabaseError } from "@/lib/validation/databaseErrors"
import { requireSuperadmin } from "@/lib/auth-server"
import { MemberNotFoundError } from "@/db/db"
import {
  getMemberStatus,
  hasLastName,
  updateMember,
  updateMemberProfile,
} from "@/db/models/memberModel"
import { isMemberEditable } from "@/lib/memberStatus"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"
import { withLegacyConsentBypass } from "@/db/legacyConsent"
import { adminProfileSchemaFor } from "@/lib/validation/schemas"
import { memberDeletedDuringEditError } from "@/lib/validation/errorMessages"

export async function updateMemberProfileAsAdmin(
  memberId: string,
  profileData: Member,
  yearDeceased: string
) {
  const authError = await requireSuperadmin()
  if (authError) {
    return { error: authError }
  }

  const status = await getMemberStatus(memberId)
  if (status === null) {
    return { success: false, error: memberDeletedDuringEditError }
  }
  if (!isMemberEditable(status)) {
    return {
      success: false,
      error: "this member's status does not allow profile editing",
    }
  }

  // year_deceased is superadmin-only, so it stays out of the shared member
  // schema and is validated here: empty clears it (null), otherwise it has to
  // pass the range the database checks -- see isYearDeceasedValid.
  const trimmedYear = yearDeceased.trim()
  if (!isYearDeceasedValid(trimmedYear)) {
    return {
      success: false,
      errors: { year_deceased: [yearDeceasedError()] },
    }
  }
  const year_deceased = trimmedYear === "" ? null : Number(trimmedYear)

  // caps come from max_catalog, fetched here rather than taken from the
  // submitted payload -- see lib/validation/catalogLimits
  const limitErrors = checkCatalogLimits(profileData, await getMaxCatalog())
  if (Object.keys(limitErrors).length > 0) {
    return { success: false, errors: limitErrors }
  }

  // the last-name rule depends on what is already stored, read here rather than
  // taken from the payload
  const lastNameMissing = !(await hasLastName(memberId))
  const schema = adminProfileSchemaFor(status === "admin_only", lastNameMissing)
  const validatedFields = schema.safeParse(profileData)

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten((i) => i.message).fieldErrors,
    }
  }

  try {
    // one transaction for the whole save: for a not-yet-consented legacy member
    // it flips gdpr_consent on, runs both members writes, then flips it back.
    // year_deceased and the profile fields are separate UPDATEs on members; the
    // catalog writes inside updateMemberProfile stay on the pool, since their
    // tables aren't gdpr-gated.
    const result = await withLegacyConsentBypass(memberId, async (client) => {
      await updateMember(memberId, { year_deceased }, client)
      return updateMemberProfile(
        memberId,
        { ...validatedFields.data, links: validatedFields.data.links ?? [] },
        client
      )
    })
    if (result.isErr()) {
      if (result.error.some((e) => e instanceof MemberNotFoundError)) {
        return { success: false, error: memberDeletedDuringEditError }
      }
      return { success: false, error: result.error.map((e) => e.message) }
    }
    return { success: true, profile: result.value }
  } catch (error: unknown) {
    return { success: false, ...describeDatabaseError(error) }
  }
}
