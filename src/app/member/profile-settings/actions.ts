"use server"

import type { Member } from "@/interfaces/models/members"

import { auth } from "@/lib/auth-server"
import {
  getMemberStatus,
  isRecordLockedByAdmin,
  updateMemberProfile,
} from "@/db/models/memberModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"
import {
  memberProfileSettingsSchema,
  adminOnlyProfileSettingsSchema,
} from "@/lib/validation/schemas"
import { profileLockedMessage } from "@/lib/validation/errorMessages"
import {
  describeDatabaseError,
  outlinedFields,
} from "@/lib/validation/databaseErrors"
import { failedColumns } from "@/db/constraintColumns"

export async function update(profileData: Member) {
  const session = await auth()
  if (!session?.user.memberId) {
    return { error: "not logged in" }
  }

  const memberId = session.user.memberId

  if (await isRecordLockedByAdmin(memberId)) {
    return { success: false, error: profileLockedMessage }
  }

  // caps come from max_catalog, fetched here rather than taken from the
  // submitted payload -- see lib/validation/catalogLimits
  const limitErrors = checkCatalogLimits(profileData, await getMaxCatalog())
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
      return {
        success: false,
        error: result.error.map((e) => e.message),
        errors: outlinedFields(result.error, schema.shape),
      }
    }
    return { success: true, profile: result.value }
  } catch (error: unknown) {
    // the field the database refused is outlined beside the generic message.
    // columns the form doesn't show (member_id) are dropped.
    const fields = (await failedColumns(error, "members")).filter(
      (column) => column in schema.shape
    )
    return { success: false, ...describeDatabaseError(error, fields) }
  }
}
