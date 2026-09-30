"use server"

import {
  isYearDeceasedValid,
  yearDeceasedError,
} from "@/lib/validation/validators"
import type { Member } from "@/interfaces/Member"

import {
  describeDatabaseError,
  outlinedFields,
  refusedColumns,
  refusedRows,
  unsavedChangesError,
} from "@/lib/validation/databaseErrors"
import { requireSuperadminSession } from "@/lib/auth-server"
import { editLockProblem } from "@/lib/editLock"
import { MemberNotFoundError, RolledBackErrors } from "@/db/db"
import { isAbortedTransaction } from "@/db/models/updateSettings"
import { failedColumns } from "@/db/constraintColumns"
import { camelCase } from "@/lib/camelCase"
import {
  fetchAdminMemberById,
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
  const { problem, session } = await requireSuperadminSession()
  if (problem) {
    return { error: problem }
  }
  const lockProblem = await editLockProblem(
    memberId,
    String(session.user.memberId)
  )
  if (lockProblem) {
    return { success: false, error: lockProblem, lockLost: true }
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

  // yearDeceased is superadmin-only, so it stays out of the shared schema and
  // is checked here: empty clears it, anything else passes the database's range
  const trimmedYear = yearDeceased.trim()
  if (!isYearDeceasedValid(trimmedYear)) {
    return {
      success: false,
      errors: { yearDeceased: [yearDeceasedError()] },
    }
  }
  const yearDeceasedValue = trimmedYear === "" ? null : Number(trimmedYear)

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
    // one transaction for the whole save, yearDeceased and the catalog writes
    // included; for a legacy member it flips gdpr_consent on and back off
    const profile = await withLegacyConsentBypass(memberId, async (client) => {
      await updateMember(memberId, { yearDeceased: yearDeceasedValue }, client)
      const result = await updateMemberProfile(
        memberId,
        { ...validatedFields.data, links: validatedFields.data.links ?? [] },
        client
      )
      // a failed catalog write aborts the transaction, so the flip-back would
      // fail with 25P02 and hide the real errors; throwing rolls back first
      if (result.isErr()) {
        throw new RolledBackErrors(result.error)
      }
      return fetchAdminMemberById(memberId, client)
    })
    return { success: true, profile }
  } catch (error: unknown) {
    if (error instanceof RolledBackErrors) {
      if (error.errors.some((e) => e instanceof MemberNotFoundError)) {
        return { success: false, error: memberDeletedDuringEditError }
      }
      // one reference for the save, then each of postgres's texts on its own
      // line; the aborted-transaction errors after the first failure are left
      // out
      const errors = error.errors.filter((e) => !isAbortedTransaction(e))
      const causes = errors.map((e) => (e.cause instanceof Error ? e.cause : e))
      const refused = refusedColumns(errors, schema.shape)
      const refusedRow = refusedRows(errors, schema.shape)
      return {
        success: false,
        error: `${unsavedChangesError(causes)}\n${causes.map((e) => e.message).join("\n")}`,
        errors: outlinedFields(errors, schema.shape),
        ...(refused && { refused }),
        ...(refusedRow && { refusedRow }),
      }
    }

    // yearDeceased is validated outside the schema, so it is kept by name
    const fields = (await failedColumns(error, "members"))
      .map(camelCase)
      .filter((field) => field === "yearDeceased" || field in schema.shape)
    const described = describeDatabaseError(error, fields, schema.shape)
    // a domain violation the app should have caught becomes an inline field
    // error, as for a member; anything else shows postgres's own text with the
    // refused field outlined. describeDatabaseError logs it either way
    if (!("error" in described)) {
      return { success: false, ...described }
    }
    return {
      success: false,
      error: `${described.error}\n${(error as Error).message}`,
      errors: described.errors,
    }
  }
}
