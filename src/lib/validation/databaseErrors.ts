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

// shown to the member and logged beside the raw error, so a screenshot finds
// the failure in the log. no i, l, o, 0 or 1: misread when copied by hand.
const referenceAlphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
const newReference = () =>
  Array.from(randomBytes(6))
    .map((byte) => referenceAlphabet[byte % referenceAlphabet.length])
    .join("")

// pg's own field names, so a typo fails the typecheck rather than never matching
// dataType is set when a domain's constraint failed, not a table's.
type PostgresError = Error & Partial<Pick<DatabaseError, "code" | "dataType">>

const isPostgresError = (error: unknown): error is PostgresError =>
  error instanceof Error && typeof (error as PostgresError).code === "string"

// a domain violation names no column, so only domains written directly map to a
// field; link and the rest go through update_settings, whose caller names it.
const fieldByDomain: Record<string, string> = {
  tel: "phone",
  mail: "email",
}

const messageByDomain: Record<string, string> = {
  tel: invalidPhoneNumberError,
  mail: invalidEmailError,
  link: invalidUrlError,
}

// a write with several values: the error names none, so ask to check them all
const ambiguousByDomain: Record<string, string> = {
  tel: ambiguousPhoneNumberError,
  mail: ambiguousEmailError,
  link: ambiguousUrlError,
}

const violatedDomain = (error: unknown): string | undefined =>
  isPostgresError(error) && error.code === checkViolation
    ? error.dataType
    : undefined

// on the error itself, or on the pg error a DataBaseError wraps as its cause
type Raise = Partial<Pick<DatabaseError, "hint" | "detail">>
const raiseOf = (error: unknown): Raise => {
  if (!(error instanceof Error)) {
    return {}
  }
  const raise = error as Raise & { cause?: unknown }
  return raise.hint !== undefined ? raise : raiseOf(raise.cause)
}

const hintOf = (error: unknown): string | undefined => raiseOf(error).hint

// a value the raise sends as a `key: value` line of its DETAIL
const detailValue = (error: unknown, key: string): string | undefined =>
  raiseOf(error)
    .detail?.split("\n")
    .find((line) => line.startsWith(`${key}: `))
    ?.slice(key.length + 2)
    .trim()

/**
 * A known domain violation puts its message on the field. Anything else gets
 * the generic message, plus empty entries that outline the traced fields.
 */
type DescribedDatabaseError =
  | { errors: FormError }
  | { error: string; errors?: FormError }

/**
 * `formShape` is the form's zod shape: a domain's field is marked only when
 * this form has it. Postgres's own message is useless to members, so it never
 * reaches the page. The app mirrors the domains, so a domain error means drift.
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
    // fixable by the member, so no reference; logged, as the app let it by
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
 * For callers with their own copy that only need the reference. One reference
 * is minted and logged, so a failure never ends up under two codes.
 */
const databaseErrorResult = (error: unknown) => {
  const reference = newReference()
  logError(`[${reference}]`, error)
  return { error: internalServerErrorWithReference(reference), reference }
}

/** For admin routes: adds the database's own text, shown below the code. */
const adminDatabaseErrorResult = (error: unknown) => ({
  ...databaseErrorResult(error),
  ...(error instanceof Error && { databaseText: error.message }),
})

/** For a failure nobody can act on; logs a reference beside the raw error. */
const genericDatabaseError = (error: unknown): string =>
  databaseErrorResult(error).error

/** For a refused save: also says that nothing was kept. */
const unsavedChangesError = (error: unknown): string => {
  const reference = newReference()
  logError(`[${reference}]`, error)
  return unsavedChangesWithReference(reference)
}

/**
 * For admin routes: a database error also carries its own text on a second
 * line, which the flash shows below a divider.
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
 * describeDatabaseError as one string. The caller names the field (forField),
 * so every domain has a message here, link included. `several`: the write
 * carried more than one value and the error names none, so it asks for all.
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
 * Traced to a field this form has, and a value the member can correct: it reads
 * better beside the field, so callers leave it out of their own flash text.
 */
const showsOnItsField = (error: Error, shape: object): boolean =>
  violatedDomain((error as { cause?: unknown }).cause) !== undefined &&
  fieldsOf(error, shape).length > 0

// keys as in catalogLimits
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
 * The inline message for a max_watch cap. Undefined unless it names a single
 * row, which leaves the outline only.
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

// the schema's own message for an empty value (invalid_type: wrong empty shape)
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

// hints that come from the db trigger functions update_members() and max_watch(),
// with the field and message for each. hints must stay in sync with the database.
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
 * Field entries for this form: a refused value or a max_watch cap carries its
 * message, anything else only an outline (the flash has the message). Reads
 * `fields` off the errors so this file needn't import the database module.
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
 * Which kind of value was refused, per field, so that input is marked rather
 * than the whole group. Only a single named column counts: a constraint over
 * several says the combination was wrong, not which part.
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
 * Which row of a group was refused, per field, so only that row is marked.
 * 0-based, in the form's order (forField maps it); single rows only.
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
