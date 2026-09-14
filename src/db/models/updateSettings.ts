/*
using the update_settings postgres procedure to update historized member attributes
in associated tables.
display_name, alias, band, affiliation, booking_contact, link, work_field,
genre, location.

see the procedures source code in db/sources/p_update_settings or in the
postgres shell with the command:

  \sf+ update_setting

*/
import { runQuery, DataBaseError, type Executor } from "../db"
import { failedColumns } from "@/db/constraintColumns"
import {
  databaseErrorMessage,
  violatedDomain,
} from "@/lib/validation/databaseErrors"
import { internalServerError } from "@/lib/validation/errorMessages"

/**
 * Where a value carrying a domain sits in each write, from the procedure's own
 * contract (see the comment on p_update_settings):
 *
 *   link             the value itself
 *   affiliation      [name, web_link]
 *   booking_contact  [name, web_link, email, phone, region_project]
 *
 * The other writes hold names or ids and carry no domain at all.
 */
const domainPositions: Record<string, Record<string, number>> = {
  link: { link: 0 },
  affiliation: { link: 1 },
  booking_contact: { link: 1, mail: 2, tel: 3 },
}

/**
 * How many values of this write could have been the one the domain refused.
 * The error names no value, so only the count decides whether the member can be
 * told which field was wrong or has to check all of them.
 */
const domainValueCount = (
  nameType: string,
  values: unknown,
  domain: string
): number => {
  const position = domainPositions[nameType]?.[domain]
  if (position === undefined || !Array.isArray(values)) {
    return 0
  }
  return values.filter((value) =>
    Array.isArray(value) ? !!value[position] : !!value
  ).length
}

const abortedTransactionCode = "25P02"

/**
 * The raw driver error for a statement postgres refused because an earlier one
 * in the same transaction failed.
 */
const hasAbortedTransactionCode = (error: unknown): boolean =>
  (error as { code?: unknown } | null)?.code === abortedTransactionCode

async function updateSettings(
  memberId: string,
  table: "names" | "geo_conn" | "fieldsgenres_conn",
  nameType:
    | "affiliation"
    | "alias"
    | "band"
    | "booking_contact"
    | "display_name"
    | "link"
    | "music genre"
    | "work field"
    | "all",
  values: string[] | number[] | (string | null)[][] | null,
  executor?: Executor
): Promise<Error[]> {
  const valueType = table === "geo_conn" ? "integer[]" : "text[]"
  const query = `CALL update_settings($1::integer, $2, $3, $4::${valueType})`
  let result
  try {
    result = await runQuery(
      query,
      [memberId, table, nameType, values],
      executor
    )
  } catch (error: unknown) {
    // a statement refused only because an earlier one in this transaction
    // failed says nothing about this write, and the failure it points at was
    // logged with its own reference. so: no reference minted, nothing logged.
    if (hasAbortedTransactionCode(error)) {
      return [new DataBaseError(internalServerError, { cause: error })]
    }
    // wrap here, at the one place the raw driver error is caught, so every
    // DataBaseError travelling in a Result is safe to print. a refused value is
    // never named by the error, so a write holding several values of that kind
    // gets the message that asks the member to check them all
    const domain = violatedDomain(error)
    const several = domain
      ? domainValueCount(nameType, values, domain) > 1
      : false
    // a domain violation names no column at all. everything else may: a
    // not-null and a raise with `using column` carry one themselves, a check or
    // unique names its constraint, whose columns pg_constraint knows. the
    // lookup runs on the pool, so the aborted transaction does not block it.
    const columns = domain ? [] : await failedColumns(error, table)
    return [
      new DataBaseError(databaseErrorMessage(error, several), {
        cause: error,
        ...(columns.length > 0 && { columns }),
      }),
    ]
  }

  if (!result) {
    return [new DataBaseError("no result returned from update_settings()")]
  }
  return []
}

/**
 * Inside a transaction, every statement after a failed one is refused with
 * 25P02 ("current transaction is aborted"). Such an error only repeats that
 * something earlier failed, so it names no field and its message tells nobody
 * anything.
 */
const isAbortedTransaction = (error: Error): boolean =>
  hasAbortedTransactionCode(error.cause)

/**
 * The same errors, attributed to the form field the call wrote, so the form can
 * outline it. updateSettings can't know the field itself: the same link write is
 * "links" in the profile forms and "website" in the invite form.
 */
const forField = (field: string, errors: Error[]): Error[] =>
  errors.map((error) =>
    error instanceof DataBaseError && !isAbortedTransaction(error)
      ? new DataBaseError(error.message, {
          cause: error.cause,
          fields: [field],
          columns: error.columns,
        })
      : error
  )

export { domainValueCount, forField, isAbortedTransaction, updateSettings }
