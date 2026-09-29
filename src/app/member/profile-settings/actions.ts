"use server"

import type { Member } from "@/interfaces/Member"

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
  refusedColumns,
  refusedRows,
  showsOnItsField,
} from "@/lib/validation/databaseErrors"
import { failedColumns } from "@/db/constraintColumns"
import { camelCase } from "@/lib/camelCase"
import { RolledBackErrors, withTransaction } from "@/db/db"
import { isAbortedTransaction } from "@/db/models/updateSettings"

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
    // one transaction for the whole save, as in the admin panel: a refused
    // write leaves the profile as it was, so the error message is true, and the
    // form still holds what the member typed
    const profile = await withTransaction(async (client) => {
      const result = await updateMemberProfile(
        memberId,
        { ...validatedFields.data, links: validatedFields.data.links ?? [] },
        client
      )
      if (result.isErr()) {
        throw new RolledBackErrors(result.error)
      }
      return result.value
    })
    return { success: true, profile }
  } catch (error: unknown) {
    if (error instanceof RolledBackErrors) {
      // the aborted-transaction errors after the first failure only repeat it
      const errors = error.errors.filter((e) => !isAbortedTransaction(e))
      // a refused value is shown under its own field, so the flash falls back
      // to "there were some errors" rather than repeating the message
      const flash = errors.filter((e) => !showsOnItsField(e, schema.shape))
      const refused = refusedColumns(errors, schema.shape)
      const refusedRow = refusedRows(errors, schema.shape)
      return {
        success: false,
        ...(flash.length > 0 && { error: flash.map((e) => e.message) }),
        errors: outlinedFields(errors, schema.shape, validatedFields.data),
        ...(refused && { refused }),
        ...(refusedRow && { refusedRow }),
      }
    }
    // the field the database refused is outlined beside the generic message.
    // columns the form doesn't show (member_id) are dropped.
    const fields = (await failedColumns(error, "members"))
      .map(camelCase)
      .filter((field) => field in schema.shape)
    return {
      success: false,
      ...describeDatabaseError(error, fields, schema.shape),
    }
  }
}
