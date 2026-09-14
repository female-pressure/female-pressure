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
    return { success: false, error: lockProblem }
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

  // yearDeceased is superadmin-only, so it stays out of the shared member
  // schema and is validated here: empty clears it (null), otherwise it has to
  // pass the range the database checks -- see isYearDeceasedValid.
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
    // one transaction for the whole save: yearDeceased, the profile fields and
    // the catalog writes inside updateMemberProfile all run on the same client.
    // for a not-yet-consented legacy member it flips gdpr_consent on first and
    // back off at the end.
    const profile = await withLegacyConsentBypass(memberId, async (client) => {
      await updateMember(memberId, { yearDeceased: yearDeceasedValue }, client)
      const result = await updateMemberProfile(
        memberId,
        { ...validatedFields.data, links: validatedFields.data.links ?? [] },
        client
      )
      // a failed catalog write has aborted the transaction, so the legacy
      // flip-back would fail with 25P02 and replace the real errors. throwing
      // rolls back before it runs.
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
      // admins read postgres's own text and look the failure up in the log,
      // so they get the raw error where a member gets the safe message. the
      // aborted-transaction errors after the first failure are left out.
      const errors = error.errors.filter((e) => !isAbortedTransaction(e))
      const refused = refusedColumns(errors, schema.shape)
      return {
        success: false,
        error: errors.map((e) =>
          e.cause instanceof Error ? e.cause.message : e.message
        ),
        errors: outlinedFields(errors, schema.shape),
        ...(refused && { refused }),
      }
    }

    // yearDeceased is validated outside the schema, so it is kept by name
    const fields = (await failedColumns(error, "members"))
      .map(camelCase)
      .filter((field) => field === "yearDeceased" || field in schema.shape)
    const described = describeDatabaseError(error, fields, schema.shape)
    // a domain violation the app should have caught still becomes an inline
    // field error, same as for a member. anything else shows admins postgres's
    // own text rather than a reference code, with the refused field outlined:
    // they can read it and look the failure up in the log.
    // describeDatabaseError has logged it either way.
    if (!("error" in described)) {
      return { success: false, ...described }
    }
    return {
      success: false,
      error: (error as Error).message,
      errors: described.errors,
    }
  }
}
