import type FormError from "@/interfaces/FormError"
import type { DatabaseError } from "pg"

import { randomBytes } from "crypto"

import {
  internalServerErrorWithReference,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
} from "./errorMessages"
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

// a domain violation names the domain, not the column, so the field is inferred
// from which form field uses that domain. the message is the same one the member
// would have seen had the app caught it, rather than a second vocabulary for the
// same problem.
const fieldByDomain: Record<string, { field: string; message: string }> = {
  tel: { field: "phone", message: invalidPhoneNumberError },
  mail: { field: "email", message: invalidEmailError },
  link: { field: "links", message: invalidUrlError },
}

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
 * Postgres's own message names schemas, domains and constraints
 * ("value for domain fp_admin.link violates check constraint
 * link_check2_decode") and says nothing anyone can do anything about, so it must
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
  fields: string[] = []
): DescribedDatabaseError => {
  const known =
    isPostgresError(error) && error.code === checkViolation && error.dataType
      ? fieldByDomain[error.dataType]
      : undefined

  if (known) {
    // the member can fix this one themselves, so no reference is needed. it is
    // still logged: reaching here means the app accepted a value the domain
    // refused, so a mirror has drifted.
    logError("[mirror drift]", error)
    return { errors: { [known.field]: [known.message] } }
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
 * else gets the generic reference. The field association is lost, so the
 * message shows at form level rather than inline on the field.
 */
const databaseErrorMessage = (error: unknown): string => {
  const described = describeDatabaseError(error)
  return "error" in described
    ? described.error
    : Object.values(described.errors)[0][0]
}

/**
 * Outline-only entries for the fields a list of errors names, kept to the keys
 * of the form's schema. Undefined when there are none, so a result without
 * outlines keeps the shape it had. Reads `fields` off the errors (see
 * DataBaseError) rather than importing the class, which keeps this file free of
 * the database module.
 */
const outlinedFields = (
  errors: Error[],
  shape: object
): FormError | undefined => {
  const fields = errors
    .flatMap((error) => (error as { fields?: string[] }).fields ?? [])
    .filter((field) => field in shape)
  return fields.length > 0
    ? Object.fromEntries(fields.map((field) => [field, []]))
    : undefined
}

export {
  databaseErrorMessage,
  databaseErrorResult,
  describeDatabaseError,
  genericDatabaseError,
  outlinedFields,
}
