"use server"

import type { Member } from "@/interfaces/models/members"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import { auth } from "@/lib/auth-server"
import {
  getMemberStatus,
  isRecordLockedByAdmin,
  updateMemberProfile,
} from "@/db/models/memberModel"
import {
  memberProfileSettingsSchema,
  adminOnlyProfileSettingsSchema,
} from "@/lib/validation/schemas"
import { recordLockedByAdminError } from "@/lib/validation/errorMessages"

const removalSuffix = (count: number, limit: number) =>
  `please remove ${count - limit} before saving.`

export async function update(profileData: Member, limits: MaxCatalogLimits) {
  const session = await auth()
  if (!session?.user.memberId) {
    return { error: "not logged in" }
  }

  const memberId = session.user.memberId

  if (await isRecordLockedByAdmin(memberId)) {
    return { success: false, error: recordLockedByAdminError }
  }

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

  // the status decides which rules apply, so it is read from the database --
  // never from the submitted payload, which the browser controls
  const status = await getMemberStatus(memberId)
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
    const result = await updateMemberProfile(memberId, {
      ...validatedFields.data,
      links: validatedFields.data.links ?? [],
    })
    if (result.isErr()) {
      return { success: false, error: result.error.map((e) => e.message) }
    }
    return { success: true, profile: result.value }
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return { success: false, error: (error as Error).message }
  }
}
