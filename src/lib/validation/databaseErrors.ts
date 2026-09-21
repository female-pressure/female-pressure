import type FormError from "@/interfaces/FormError"
import type { DatabaseError } from "pg"

import { randomBytes } from "crypto"

import {
  ambiguousEmailError,
  ambiguousPhoneNumberError,
  ambiguousUrlError,
  internalServerErrorWithReference,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
} from "./errorMessages"
import { camelCase } from "@/lib/camelCase"
import { logError } from "@/lib/log"

// postgres error codes, https://www.postgresql.org/docs/15/errcodes-appendix.html
const checkViolation = "23514"

// a short code shown to the member and logged beside the raw error, so a
// screenshot is enough for an admin to find the exact failure in
// ~/prod/node_server/. no i, l, o, 0 or 1, which are misread when copied by hand.
const referenceAlphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
const newReference = () =>
  Array.from(randomBytes(6))
    .map((byte) => referenceAlphabet[byte % referenceAlphabet.length])
    .join("")

// field names come from pg's own type, so a misspelled one fails the typecheck
// instead of silently never matching. dataType is set when the value failed a
// domain's constraint rather than a table's.
type PostgresError = Error & Partial<Pick<DatabaseError, "code" | "dataType">>

const isPostgresError = (error: unknown): error is PostgresError =>
  error instanceof Error && typeof (error as PostgresError).code === "string"

// a domain violation names the domain, not the table and not the column. the
// only columns carrying one that are written directly are members.email,
// members.email_tobe (mail) and members.phone (tel), so those are the fields it
// can be attributed to here. every other domain column - names.web_link,
// names.email, names.phone, links.link - is written through update_settings,
// where the caller names the field itself (see forField), which is why link is
// absent below.
const fieldByDomain: Record<string, string> = {
  tel: "phone",
  mail: "email",
}

// the message the member can act on, for both paths: on the field where the
// field can be named, on its own where the caller already knows it
const messageByDomain: Record<string, string> = {
  tel: invalidPhoneNumberError,
  mail: invalidEmailError,
  link: invalidUrlError,
}

// the same, for a write that carried several values: the error names no value,
// so the member is asked to check them all
const ambiguousByDomain: Record<string, string> = {
  tel: ambiguousPhoneNumberError,
  mail: ambiguousEmailError,
  link: ambiguousUrlError,
}

const violatedDomain = (error: unknown): string | undefined =>
  isPostgresError(error) && error.code === checkViolation
    ? error.dataType
    : undefined

/**
 * A known domain violation carries the message the member can act on, inline
 * on its field. Everything else carries the generic message, plus an empty
 * entry per field the caller could trace the error to, which outlines those
 * fields without a second message under them.
 */
type DescribedDatabaseError =
  | { errors: FormError }
  | { error: string; errors?: FormError }

/**
 * Turn a database error into something a member can act on.
 *
 * `formShape` is the form's zod shape - its field names - not a database
 * schema. A domain's field is only marked when this form has it.
 *
 * Postgres's own message names schemas, domains and constraints
 * ("value for domain fp_admin.link violates check constraint
 * link_check2_percentdecode") and says nothing anyone can do anything about, so it must
 * never reach the page. Where the error identifies a domain we know, this
 * returns a field error, which puts the field into its error state with an
 * inline message and shows the ordinary "there were some errors" flash.
 * Everything else gets the generic flash.
 *
 * The app mirrors all three domains, so reaching this at all means the mirror
 * and the domain have drifted. The raw error still goes to the server log.
 */
const describeDatabaseError = (
  error: unknown,
  fields: string[] = [],
  formShape?: object
): DescribedDatabaseError => {
  const domain = violatedDomain(error)
  const field = domain ? fieldByDomain[domain] : undefined

  // a form without that field has nothing to mark, so the error takes the
  // generic path below instead
  if (domain && field && (!formShape || field in formShape)) {
    // the member can fix this one themselves, so no reference is needed. it is
    // still logged: reaching here means the app accepted a value the domain
    // refused, so a mirror has drifted.
    logError("[mirror drift]", error)
    return { errors: { [field]: [messageByDomain[domain]] } }
  }

  return {
    error: genericDatabaseError(error),
    ...(fields.length > 0 && {
      errors: Object.fromEntries(fields.map((field) => [field, []])),
    }),
  }
}

/**
 * The same failure in both forms: the generic message, and the reference on its
 * own. The second is for callers whose own copy already says more than "an
 * unexpected error occurred" - "could not load member", say - and only need the
 * code appended to it. One reference is minted and logged either way, so the
 * two can never describe the same failure under different codes.
 */
const databaseErrorResult = (error: unknown) => {
  const reference = newReference()
  logError(`[${reference}]`, error)
  return { error: internalServerErrorWithReference(reference), reference }
}

/**
 * The message for a failure nobody can act on, with a reference logged beside
 * the raw error. Exported for the few places that build their own error result
 * rather than throwing.
 */
const genericDatabaseError = (error: unknown): string =>
  databaseErrorResult(error).error

/**
 * The same decision as describeDatabaseError, flattened to a single string, for
 * the places that carry an error as a value rather than as a form result: a
 * known domain violation keeps the message the member can act on, everything
 * else gets the generic reference. The field is not named here - the caller
 * names it (forField) - so all three domains have a message, including link.
 *
 * `several` says the refused write carried more than one value, as a group of
 * web links or affiliations does. The error names no value, so the message then
 * has to ask the member to check all of them.
 */
const databaseErrorMessage = (error: unknown, several = false): string => {
  const domain = violatedDomain(error)
  if (domain && messageByDomain[domain]) {
    // the same drift as in describeDatabaseError, and logged for the same reason
    logError("[mirror drift]", error)
    return several ? ambiguousByDomain[domain] : messageByDomain[domain]
  }
  return genericDatabaseError(error)
}

const fieldsOf = (error: Error, shape: object): string[] =>
  ((error as { fields?: string[] }).fields ?? []).filter(
    (field) => field in shape
  )

/**
 * True when the form can show this error on a field of its own: the caller
 * traced it to a field this form has, and the database refused a value the
 * member can correct. Those read better beside the field than in the flash, so
 * a caller showing its own flash text leaves them out of it.
 */
const showsOnItsField = (error: Error, shape: object): boolean =>
  violatedDomain((error as { cause?: unknown }).cause) !== undefined &&
  fieldsOf(error, shape).length > 0

/**
 * Entries for the fields a list of errors names, kept to the keys of the form's
 * schema. A refused value carries its message, so the member reads it under the
 * marked field; anything else is outline-only and leaves the message to the
 * flash. Undefined when there are none, so a result without outlines keeps the
 * shape it had. Reads `fields` off the errors (see DataBaseError) rather than
 * importing the class, which keeps this file free of the database module.
 */
const outlinedFields = (
  errors: Error[],
  shape: object
): FormError | undefined => {
  const entries = errors.flatMap((error): [string, string[]][] => {
    const message = showsOnItsField(error, shape) ? [error.message] : []
    return fieldsOf(error, shape).map((field) => [field, message])
  })
  return entries.length > 0 ? Object.fromEntries(entries) : undefined
}

/**
 * Which kind of value the database refused, per form field, where it said so
 * unambiguously: `{ booking: "webLink" }`. A group holding one kind of value
 * per input marks that input instead of the whole group.
 *
 * Only a single named column counts. A constraint over several columns
 * (names_check tests name, web_link, email, phone and region_project together)
 * says the combination was wrong, not which part of it, so those keep the
 * group-wide marking they have today. Camel-cased to the form's own spelling,
 * as the column names and the app's keys differ only in that.
 */
const refusedColumns = (
  errors: Error[],
  shape: object
): Record<string, string> | undefined => {
  const entries = errors.flatMap((error): [string, string][] => {
    const columns = (error as { columns?: string[] }).columns ?? []
    return columns.length === 1
      ? fieldsOf(error, shape).map((field) => [field, camelCase(columns[0])])
      : []
  })
  return entries.length > 0 ? Object.fromEntries(entries) : undefined
}

export {
  databaseErrorMessage,
  databaseErrorResult,
  describeDatabaseError,
  genericDatabaseError,
  outlinedFields,
  refusedColumns,
  showsOnItsField,
  violatedDomain,
}
