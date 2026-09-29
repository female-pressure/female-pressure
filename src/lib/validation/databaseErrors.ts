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
  maximumReachedError,
  unsavedChangesWithReference,
} from "./errorMessages"
import { camelCase } from "@/lib/camelCase"
import { logError } from "@/lib/log"

// postgres error codes, https://www.postgresql.org/docs/15/errcodes-appendix.html
const checkViolation = "23514"

// a short code shown to the member and logged beside the raw error, so a
// screenshot is enough to find the failure in ~/prod/node_server/. no i, l, o,
// 0 or 1: they are misread when copied by hand.
const referenceAlphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
const newReference = () =>
  Array.from(randomBytes(6))
    .map((byte) => referenceAlphabet[byte % referenceAlphabet.length])
    .join("")

// field names come from pg's own type, so a typo fails the typecheck instead of
// never matching. dataType is set when a domain's constraint failed, not a
// table's.
type PostgresError = Error & Partial<Pick<DatabaseError, "code" | "dataType">>

const isPostgresError = (error: unknown): error is PostgresError =>
  error instanceof Error && typeof (error as PostgresError).code === "string"

// a domain violation names the domain, not the table or column. only
// members.email, members.email_tobe [mail] and members.phone [tel] are written
// directly, so only those can be attributed here; every other domain column
// goes through update_settings, where the caller names the field itself
// [forField] — which is why link is absent.
const fieldByDomain: Record<string, string> = {
  tel: "phone",
  mail: "email",
}

// the message the member can act on: on the field where it can be named, on
// its own where the caller already knows it
const messageByDomain: Record<string, string> = {
  tel: invalidPhoneNumberError,
  mail: invalidEmailError,
  link: invalidUrlError,
}

// for a write carrying several values: the error names none, so the member is
// asked to check them all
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
 * A known domain violation carries the message inline on its field. Everything
 * else carries the generic message plus an empty entry per traced field, which
 * outlines those fields without a second message under them.
 */
type DescribedDatabaseError =
  | { errors: FormError }
  | { error: string; errors?: FormError }

/**
 * Turn a database error into something a member can act on. `formShape` is the
 * form's zod shape, not a database schema: a domain's field is marked only when
 * this form has it.
 *
 * Postgres's own message names schemas, domains and constraints and says
 * nothing anyone can act on, so it must never reach the page. A known domain
 * gives a field error [inline message, ordinary flash]; everything else the
 * generic flash.
 *
 * The app mirrors all three domains, so getting here means a mirror has
 * drifted. The raw error still goes to the server log.
 */
const describeDatabaseError = (
  error: unknown,
  fields: string[] = [],
  formShape?: object
): DescribedDatabaseError => {
  const domain = violatedDomain(error)
  const field = domain ? fieldByDomain[domain] : undefined

  // a form without that field has nothing to mark: generic path below
  if (domain && field && (!formShape || field in formShape)) {
    // the member can fix this one, so no reference — still logged, since the
    // app accepted a value the domain refused
    logError("[mirror drift]", error)
    return { errors: { [field]: [messageByDomain[domain]] } }
  }

  return {
    error: unsavedChangesError(error),
    ...(fields.length > 0 && {
      errors: Object.fromEntries(fields.map((field) => [field, []])),
    }),
  }
}

/**
 * The generic message and the reference on its own, for callers whose own copy
 * already says more than "an unexpected error occurred" and only need the code
 * appended. One reference is minted and logged either way, so the same failure
 * cannot end up under two codes.
 */
const databaseErrorResult = (error: unknown) => {
  const reference = newReference()
  logError(`[${reference}]`, error)
  return { error: internalServerErrorWithReference(reference), reference }
}

/**
 * The message for a failure nobody can act on, with a reference logged beside
 * the raw error. Exported for the places that build their own error result.
 */
const genericDatabaseError = (error: unknown): string =>
  databaseErrorResult(error).error

/**
 * genericDatabaseError for a save that was refused: says that nothing was kept.
 */
const unsavedChangesError = (error: unknown): string => {
  const reference = newReference()
  logError(`[${reference}]`, error)
  return unsavedChangesWithReference(reference)
}

/**
 * describeDatabaseError flattened to one string, for errors carried as a value
 * rather than as a form result. The caller names the field [forField], so all
 * three domains have a message here, link included.
 *
 * `several` says the write carried more than one value, as a group of web links
 * does: the error names none, so the message asks for all of them.
 */
const databaseErrorMessage = (error: unknown, several = false): string => {
  const domain = violatedDomain(error)
  if (domain && messageByDomain[domain]) {
    // the same mirror drift as in describeDatabaseError
    logError("[mirror drift]", error)
    return several ? ambiguousByDomain[domain] : messageByDomain[domain]
  }
  return unsavedChangesError(error)
}

const fieldsOf = (error: Error, shape: object): string[] =>
  ((error as { fields?: string[] }).fields ?? []).filter(
    (field) => field in shape
  )

/**
 * True when the form can show this error on a field of its own: traced to a
 * field this form has, and a value the member can correct. Those read better
 * beside the field, so a caller with its own flash text leaves them out of it.
 */
const showsOnItsField = (error: Error, shape: object): boolean =>
  violatedDomain((error as { cause?: unknown }).cause) !== undefined &&
  fieldsOf(error, shape).length > 0

// the catalog sections as catalogLimits names them, singular and plural
const catalogNouns: Record<string, [string, string]> = {
  aliases: ["alias", "aliases"],
  bands: ["band name", "band names"],
  affiliations: ["affiliation", "affiliations"],
  links: ["link", "links"],
  locations: ["location", "locations"],
  workfields: ["work field", "work fields"],
  genres: ["music genre", "music genres"],
  booking: ["booking contact", "booking contacts"],
}

// where a row's text is, for the sections whose rows are objects: the first
// one filled in. a booking contact's name is optional, email is its first
// choice after it. the other sections hold plain strings
const entryKeys: Record<string, string[]> = {
  links: ["url"],
  affiliations: ["name"],
  locations: ["name"],
  booking: ["name", "email", "webLink", "phone"],
}

const entryOf = (field: string, row: unknown): string | undefined => {
  if (typeof row === "string") {
    return row.trim() || undefined
  }
  if (!row || typeof row !== "object") {
    return undefined
  }
  const values = row as Record<string, unknown>
  return (entryKeys[field] ?? [])
    .map((key) => values[key])
    .find(
      (value): value is string => typeof value === "string" && !!value.trim()
    )
    ?.trim()
}

/**
 * The inline message for a max_watch cap: the refused entry, from the form
 * row the error names, and the maximum from the raise. Undefined when the
 * error is no cap or the entry cannot be found, which leaves the outline.
 */
const reachedMaximumMessage = (
  error: Error,
  field: string,
  data?: object
): string | undefined => {
  const { maximum, rows } = error as { maximum?: number; rows?: number[] }
  const noun = catalogNouns[field]
  if (maximum === undefined || !noun || rows?.length !== 1 || !data) {
    return undefined
  }
  const section = (data as Record<string, unknown>)[field]
  const entry = Array.isArray(section)
    ? entryOf(field, section[rows[0]])
    : undefined
  return entry
    ? maximumReachedError(entry, maximum, noun[maximum === 1 ? 0 : 1])
    : undefined
}

/**
 * Entries for the fields the errors name, kept to the form schema's keys. A
 * refused value carries its message under the marked field, and so does a
 * max_watch cap when `data`, the form's values, is given; anything else is
 * outline-only and leaves the message to the flash. Undefined when there are
 * none. Reads `fields` off the errors rather than importing DataBaseError,
 * which keeps this file free of the database module.
 */
const outlinedFields = (
  errors: Error[],
  shape: object,
  data?: object
): FormError | undefined => {
  const entries = errors.flatMap((error): [string, string[]][] =>
    fieldsOf(error, shape).map((field) => {
      if (showsOnItsField(error, shape)) {
        return [field, [error.message]]
      }
      const reached = reachedMaximumMessage(error, field, data)
      return [field, reached ? [reached] : []]
    })
  )
  return entries.length > 0 ? Object.fromEntries(entries) : undefined
}

/**
 * Which kind of value the database refused, per form field, where it said so
 * unambiguously: `{ booking: "webLink" }` marks that input rather than the
 * whole group.
 *
 * Only a single named column counts: a constraint over several [names_check
 * tests name, web_link, email, phone and region_project together] says the
 * combination was wrong, not which part, so those keep the group-wide marking.
 * Camel-cased to the form's spelling, which is the only difference.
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

/**
 * Which row of a group the database refused, per form field, where it said so:
 * `{ affiliations: 1 }` marks the second affiliation rather than all of them.
 * The row is the form's own [forField maps it], 0-based. Only a single row
 * counts, as with refusedColumns.
 */
const refusedRows = (
  errors: Error[],
  shape: object
): Record<string, number> | undefined => {
  const entries = errors.flatMap((error): [string, number][] => {
    const rows = (error as { rows?: number[] }).rows ?? []
    return rows.length === 1
      ? fieldsOf(error, shape).map((field) => [field, rows[0]])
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
  refusedRows,
  showsOnItsField,
  unsavedChangesError,
  violatedDomain,
}
