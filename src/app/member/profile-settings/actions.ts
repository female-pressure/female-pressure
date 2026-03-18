"use server"

import type { Member } from "@/interfaces/models/members"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import { auth } from "@/app/auth"
import { updateMemberProfile } from "@/db/models/memberModel"
import { memberProfileSettingsSchema } from "@/lib/validation/schemas"

export async function update(profileData: Member, limits: MaxCatalogLimits) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "not logged in" }
  }

  const memberId = session.user.memberid

  // Validate array lengths against current max_catalog limits
  const limitErrors: Record<string, string[]> = {}

  if ((profileData.aliases?.length ?? 0) > limits.aliases) {
    limitErrors.aliases = [
      `you can have a maximum of ${limits.aliases} alias${limits.aliases === 1 ? "" : "es"}. please remove ${(profileData.aliases?.length ?? 0) - limits.aliases} before saving.`,
    ]
  }
  if ((profileData.bands?.length ?? 0) > limits.bands) {
    limitErrors.bands = [
      `you can have a maximum of ${limits.bands} band name${limits.bands === 1 ? "" : "s"}. please remove ${(profileData.bands?.length ?? 0) - limits.bands} before saving.`,
    ]
  }
  if ((profileData.affiliations?.length ?? 0) > limits.affiliations) {
    limitErrors.affiliations = [
      `you can have a maximum of ${limits.affiliations} affiliation${limits.affiliations === 1 ? "" : "s"}. please remove ${(profileData.affiliations?.length ?? 0) - limits.affiliations} before saving.`,
    ]
  }
  if ((profileData.locations?.length ?? 0) > limits.locations) {
    limitErrors.locations = [
      `you can have a maximum of ${limits.locations} location${limits.locations === 1 ? "" : "s"}. please remove ${(profileData.locations?.length ?? 0) - limits.locations} before saving.`,
    ]
  }
  if ((profileData.booking?.length ?? 0) > limits.booking_contacts) {
    limitErrors.booking = [
      `you can have a maximum of ${limits.booking_contacts} booking contact${limits.booking_contacts === 1 ? "" : "s"}. please remove ${(profileData.booking?.length ?? 0) - limits.booking_contacts} before saving.`,
    ]
  }
  if ((profileData.workfields?.length ?? 0) > limits.work_fields) {
    limitErrors.workfields = [
      `you can have a maximum of ${limits.work_fields} work field${limits.work_fields === 1 ? "" : "s"}. please remove ${(profileData.workfields?.length ?? 0) - limits.work_fields} before saving.`,
    ]
  }
  if ((profileData.genres?.length ?? 0) > limits.genres) {
    limitErrors.genres = [
      `you can have a maximum of ${limits.genres} music genre${limits.genres === 1 ? "" : "s"}. please remove ${(profileData.genres?.length ?? 0) - limits.genres} before saving.`,
    ]
  }
  if ((profileData.links?.length ?? 0) > limits.links) {
    limitErrors.links = [
      `you can have a maximum of ${limits.links} link${limits.links === 1 ? "" : "s"}. please remove ${(profileData.links?.length ?? 0) - limits.links} before saving.`,
    ]
  }

  if (Object.keys(limitErrors).length > 0) {
    return { success: false, errors: limitErrors }
  }

  const validatedFields = memberProfileSettingsSchema.safeParse(profileData)

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  try {
    const result = await updateMemberProfile(memberId, validatedFields.data)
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
