import type FormError from "@/interfaces/FormError"
import type { DatabaseError } from "pg"

import { randomBytes } from "crypto"

import {
  ambiguousEmailError,
  ambiguousPhoneNumberError,
  ambiguousUrlError,
  emailTakenError,
  firstNameWrongEndingError,
  internalServerErrorWithReference,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
  maximumReachedError,
  slugBlockedError,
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

// hint and DETAIL of a raise: on the error itself, or on the database error a
// DataBaseError wraps as its cause
type Raise = Partial<Pick<DatabaseError, "hint" | "detail">>
const raiseOf = (error: unknown): Raise => {
  if (!(error instanceof Error)) {
    return {}
  }
  const raise = error as Raise & { cause?: unknown }
  return raise.hint !== undefined ? raise : raiseOf(raise.cause)
}

// the hint of a raise, for callers that recognise one themselves
const hintOf = (error: unknown): string | undefined => raiseOf(error).hint

// a value the raise sends as a `key: value` line of its DETAIL
const detailValue = (error: unknown, key: string): string | undefined =>
  raiseOf(error)
    .detail?.split("\n")
    .find((line) => line.startsWith(`${key}: `))
    ?.slice(key.length + 2)
    .trim()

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
 * databaseErrorResult for admin routes: the database's own text as well, which
 * the page shows below the code
 */
const adminDatabaseErrorResult = (error: unknown) => ({
  ...databaseErrorResult(error),
  ...(error instanceof Error && { databaseText: error.message }),
})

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
 * For admin routes. A database error becomes the generic message with a
 * reference, plus the database's own text on a second line, which the flash
 * shows below a divider.
 */
const adminErrorMessage = (
  error: unknown,
  fallback: string,
  saving = true
): string => {
  if (isPostgresError(error)) {
    const message = saving
      ? unsavedChangesError(error)
      : genericDatabaseError(error)
    return `${message}\n${error.message}`
  }
  logError(error)
  return error instanceof Error ? error.message : fallback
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

/**
 * The inline message for a max_watch cap, under the section whose refused
 * entry is marked. Undefined when the error is no cap or names no single
 * row, which leaves the outline.
 */
const reachedMaximumMessage = (
  error: Error,
  field: string
): string | undefined => {
  const { maximum, rows } = error as { maximum?: number; rows?: number[] }
  const noun = catalogNouns[field]
  return maximum !== undefined && noun && rows?.length === 1
    ? maximumReachedError(maximum, noun[maximum === 1 ? 0 : 1])
    : undefined
}

// both functions refuse a new slug inside the waiting period with this hint;
// the admin's slug edit reads it too
const slugWaitHint = "slug waiting period not over"

// the form's own message for the field left empty, taken from its schema
const emptyFieldMessage = (
  shape: object,
  field: string
): string | undefined => {
  const schema = (shape as Record<string, unknown>)[field] as
    | {
        safeParse?: (value: unknown) => {
          error?: { issues: { code: string; message: string }[] }
        }
      }
    | undefined
  for (const empty of ["", [], false]) {
    const issue = schema?.safeParse?.(empty).error?.issues[0]
    if (issue && issue.code !== "invalid_type") {
      return issue.message
    }
  }
  return undefined
}

// update_members() and max_watch() hints [db-source/f_update_members.sql,
// f_max_watch.sql]: the field each is about, and the message under it.
// "empty": the form's own message for that field left empty; none: outline only
const hintFields: Record<
  string,
  { field: string; message?: "empty" | ((error: unknown) => string) }
> = {
  "first_name wrong ending": {
    field: "firstName",
    message: () => firstNameWrongEndingError,
  },
  "no insert without first_name": { field: "firstName", message: "empty" },
  "no insert without last_name": { field: "lastName", message: "empty" },
  "no insert without email_tobe": { field: "email", message: "empty" },
  "email_tobe taken": { field: "email", message: () => emailTakenError },
  "gdpr_consent missing": { field: "gdprConsent", message: "empty" },
  "no create account without password": { field: "password", message: "empty" },
  "no create account without display name": {
    field: "displayName",
    message: "empty",
  },
  "no create account without location": {
    field: "locations",
    message: "empty",
  },
  "no create account without work field": {
    field: "workfields",
    message: "empty",
  },
  [slugWaitHint]: {
    field: "displayName",
    message: (error) =>
      slugBlockedError(
        detailValue(error, "blocked_until")?.match(/^\d{4}-\d{2}-\d{2}/)?.[0]
      ),
  },
  "no delete of display_name": { field: "displayName", message: "empty" },
  "no delete of last link": { field: "links", message: "empty" },
  "no delete of last work field": { field: "workfields", message: "empty" },
  "no delete of last location": { field: "locations", message: "empty" },
}

// the field a known hint names, with its message, if this form has the field
const hintedField = (
  error: Error,
  shape: object
): [string, string[]] | undefined => {
  const hint = raiseOf(error).hint
  const known = hint ? hintFields[hint] : undefined
  if (!known || !(known.field in shape)) {
    return undefined
  }
  const message =
    known.message === "empty"
      ? emptyFieldMessage(shape, known.field)
      : known.message?.(error)
  return [known.field, message ? [message] : []]
}

/**
 * Entries for the fields the errors name, kept to the form schema's keys. A
 * refused value carries its message under the marked field, and so does a
 * max_watch cap; anything else is outline-only and leaves the message to the
 * flash. A known update_members() hint names its field too. Undefined when
 * there are none. Reads `fields` off the errors rather than importing
 * DataBaseError, which keeps this file free of the database module.
 */
const outlinedFields = (
  errors: Error[],
  shape: object
): FormError | undefined => {
  const entries = errors.flatMap((error): [string, string[]][] => {
    const hinted = hintedField(error, shape)
    return [
      ...(hinted ? [hinted] : []),
      ...fieldsOf(error, shape)
        .filter((field) => field !== hinted?.[0])
        .map((field): [string, string[]] => {
          if (showsOnItsField(error, shape)) {
            return [field, [error.message]]
          }
          const reached = reachedMaximumMessage(error, field)
          return [field, reached ? [reached] : []]
        }),
    ]
  })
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
  adminDatabaseErrorResult,
  adminErrorMessage,
  databaseErrorMessage,
  databaseErrorResult,
  describeDatabaseError,
  detailValue,
  genericDatabaseError,
  hintOf,
  outlinedFields,
  refusedColumns,
  refusedRows,
  showsOnItsField,
  slugWaitHint,
  unsavedChangesError,
  violatedDomain,
}
