/*
the update_settings procedure writes the historized member attributes:
display_name, alias, band, affiliation, booking_contact, link, work_field,
genre, location. its source is in db/sources/p_update_settings, or \sf+
update_setting in psql.
*/
import { runQuery, DataBaseError, type Executor } from "../db"
import { failedColumns } from "@/db/constraintColumns"
import {
  databaseErrorMessage,
  violatedDomain,
} from "@/lib/validation/databaseErrors"
import { internalServerError } from "@/lib/validation/errorMessages"

/**
 * Where a domain value sits in each write, per the procedure's contract:
 * link is the value itself, affiliation is [name, web_link], booking_contact
 * [name, web_link, email, phone, region_project]. The rest carry no domain.
 */
const domainPositions: Record<string, Record<string, number>> = {
  link: { link: 0 },
  affiliation: { link: 1 },
  booking_contact: { link: 1, mail: 2, tel: 3 },
}

/**
 * How many values of this write the domain could have refused: the error names
 * none, so the count decides whether one field can be named.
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

/**
 * The rank of the row a refused write was about, from the first line of
 * DETAIL: postgres's own `Failing row contains (…)` for a check or not-null
 * violation, or `Failing row PK (…)` / `Failing row contains (…)` from a raise
 * in max_watch. The first three columns are member_id, then name_type [names],
 * geo_id [geo_conn] or name [fieldsgenres_conn], then rank. Only the name can
 * hold a comma, and no work field or genre name does, so the third value is
 * safe to read even when a later one — a name, a link — holds commas. Anything
 * else carries no rank.
 */
const failingRowRank =
  /^Failing row (?:contains|PK) \(([^,]*), ([^,]*), (\d+)[,)]/

const failedRank = (error: unknown): number | undefined => {
  const detail = (error as { detail?: unknown } | null)?.detail
  if (typeof detail !== "string") {
    return undefined
  }
  const match = failingRowRank.exec(detail.split("\n")[0].trim())
  const rank = match ? Number(match[3]) : NaN
  return rank >= 1 ? rank : undefined
}

// max_watch's caps: "maximum of 3 for work field exceeded. …" and "maximum of 3
// places exceeded. …". Andreas keeps this opening as it is, the app reads it
const capReached = /^maximum of (\d+) (?:for .+|places) exceeded\./

const reachedMaximum = (error: unknown): number | undefined => {
  const message = (error as { message?: unknown } | null)?.message
  const match = typeof message === "string" ? capReached.exec(message) : null
  return match ? Number(match[1]) : undefined
}

const abortedTransactionCode = "25P02"

/**
 * A statement refused because an earlier one in the transaction failed.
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
    // says nothing about this write, and the failure behind it was logged with
    // its own reference — so nothing is minted or logged here
    if (hasAbortedTransactionCode(error)) {
      return [new DataBaseError(internalServerError, { cause: error })]
    }
    // wrapped at the one place the driver error is caught, so every
    // DataBaseError in a Result is safe to print; a write holding several
    // values of the refused kind asks the member to check them all
    const domain = violatedDomain(error)
    const several = domain
      ? domainValueCount(nameType, values, domain) > 1
      : false
    // a domain violation names no column; a not-null or `using column` carries
    // one, a check or unique names its constraint, whose columns pg_constraint
    // knows. the lookup runs on the pool, past the aborted transaction
    const columns = domain ? [] : await failedColumns(error, table)
    // rank is the 1-based position in the array written [p_update_settings],
    // so the row is the entry at rank - 1. a domain violation has no DETAIL at
    // all
    const rank = domain ? undefined : failedRank(error)
    const maximum = reachedMaximum(error)
    return [
      new DataBaseError(databaseErrorMessage(error, several), {
        cause: error,
        ...(columns.length > 0 && { columns }),
        ...(rank !== undefined && { rows: [rank - 1] }),
        ...(maximum !== undefined && { maximum }),
      }),
    ]
  }

  if (!result) {
    return [new DataBaseError("no result returned from update_settings()")]
  }
  return []
}

/**
 * 25P02, "current transaction is aborted": only repeats that something earlier
 * failed, names no field and tells nobody anything.
 */
const isAbortedTransaction = (error: Error): boolean =>
  hasAbortedTransactionCode(error.cause)

/**
 * The same errors, attributed to the field the call wrote: updateSettings
 * cannot know it, the same link write is "links" here and "website" there.
 *
 * `formRowOf` turns a position in the array written into the form's row, for
 * a caller that left rows out of the array [empty affiliations]. Without it
 * the two are the same. A position it cannot place marks no row.
 */
const forField = (
  field: string,
  errors: Error[],
  formRowOf: (position: number) => number | undefined = (position) => position
): Error[] =>
  errors.map((error) => {
    if (!(error instanceof DataBaseError) || isAbortedTransaction(error)) {
      return error
    }
    const rows = error.rows
      ?.map(formRowOf)
      .filter((row): row is number => row !== undefined)
    return new DataBaseError(error.message, {
      cause: error.cause,
      fields: [field],
      columns: error.columns,
      ...(rows && rows.length > 0 && { rows }),
      maximum: error.maximum,
    })
  })

export {
  domainValueCount,
  failedRank,
  forField,
  isAbortedTransaction,
  reachedMaximum,
  updateSettings,
}
