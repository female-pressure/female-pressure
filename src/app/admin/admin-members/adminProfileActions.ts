"use server"

import type { Member } from "@/interfaces/models/members"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import { requireSuperadmin } from "@/lib/auth-server"
import { MemberNotFoundError } from "@/db/db"
import {
  getMemberStatus,
  updateMember,
  updateMemberProfile,
} from "@/db/models/memberModel"
import { isMemberEditable } from "@/lib/memberStatus"
import { withLegacyConsentBypass } from "@/db/legacyConsent"
import {
  adminOnlyProfileSettingsSchema,
  memberProfileSettingsSchema,
} from "@/lib/validation/schemas"
import { memberDeletedDuringEditError } from "@/lib/validation/errorMessages"

const removalSuffix = (count: number, limit: number) =>
  `please remove ${count - limit} before saving.`

export async function updateMemberProfileAsAdmin(
  memberId: string,
  profileData: Member,
  limits: MaxCatalogLimits,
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
  // be four digits.
  const trimmedYear = yearDeceased.trim()
  if (trimmedYear !== "" && !/^\d{4}$/.test(trimmedYear)) {
    return {
      success: false,
      errors: { year_deceased: ["enter a four digit year or leave it empty"] },
    }
  }
  const year_deceased = trimmedYear === "" ? null : Number(trimmedYear)

  // Validate array lengths against current max_catalog limits
  const limitErrors: Record<string, string[]> = {}

  const aliasCount = profileData.aliases?.length ?? 0
  if (aliasCount > limits.aliases) {
    limitErrors.aliases = [
      `you can have a maximum of ${limits.aliases} alias${limits.aliases === 1 ? "" : "es"}. ` +
        removalSuffix(aliasCount, limits.aliases),
    ]
  }
  const bandCount = profileData.bands?.length ?? 0
  if (bandCount > limits.bands) {
    limitErrors.bands = [
      `you can have a maximum of ${limits.bands} band name${limits.bands === 1 ? "" : "s"}. ` +
        removalSuffix(bandCount, limits.bands),
    ]
  }
  const affiliationCount =
    profileData.affiliations?.filter((a) => a.name.trim()).length ?? 0
  if (affiliationCount > limits.affiliations) {
    limitErrors.affiliations = [
      `you can have a maximum of ${limits.affiliations} affiliation${limits.affiliations === 1 ? "" : "s"}. ` +
        removalSuffix(affiliationCount, limits.affiliations),
    ]
  }
  const locationCount = profileData.locations?.length ?? 0
  if (locationCount > limits.locations) {
    limitErrors.locations = [
      `you can have a maximum of ${limits.locations} location${limits.locations === 1 ? "" : "s"}. ` +
        removalSuffix(locationCount, limits.locations),
    ]
  }
  const bookingCount = profileData.booking?.length ?? 0
  if (bookingCount > limits.booking_contacts) {
    limitErrors.booking = [
      `you can have a maximum of ${limits.booking_contacts} booking contact${limits.booking_contacts === 1 ? "" : "s"}. ` +
        removalSuffix(bookingCount, limits.booking_contacts),
    ]
  }
  const workfieldCount = profileData.workfields?.length ?? 0
  if (workfieldCount > limits.work_fields) {
    limitErrors.workfields = [
      `you can have a maximum of ${limits.work_fields} work field${limits.work_fields === 1 ? "" : "s"}. ` +
        removalSuffix(workfieldCount, limits.work_fields),
    ]
  }
  const genreCount = profileData.genres?.length ?? 0
  if (genreCount > limits.genres) {
    limitErrors.genres = [
      `you can have a maximum of ${limits.genres} music genre${limits.genres === 1 ? "" : "s"}. ` +
        removalSuffix(genreCount, limits.genres),
    ]
  }
  const linkCount = profileData.links?.length ?? 0
  if (linkCount > limits.links) {
    limitErrors.links = [
      `you can have a maximum of ${limits.links} link${limits.links === 1 ? "" : "s"}. ` +
        removalSuffix(linkCount, limits.links),
    ]
  }

  if (Object.keys(limitErrors).length > 0) {
    return { success: false, errors: limitErrors }
  }

  const schema =
    status === "admin_only"
      ? adminOnlyProfileSettingsSchema
      : memberProfileSettingsSchema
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
    // eslint-disable-next-line no-console
    console.error(error)
    return { success: false, error: (error as Error).message }
  }
}
