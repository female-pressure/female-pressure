// the update_settings procedure writes the historized member attributes; its
// source is in db/sources/p_update_settings
import { runQuery, DataBaseError, type Executor } from "../db"
import { failedColumns } from "@/db/constraintColumns"
import {
  databaseErrorMessage,
  detailValue,
  hintOf,
  violatedDomain,
} from "@/lib/validation/databaseErrors"
import { internalServerError } from "@/lib/validation/errorMessages"

// where each write carries its domain values, per the procedure's contract
const domainPositions: Record<string, Record<string, number>> = {
  link: { link: 0 },
  affiliation: { link: 1 },
  booking_contact: { link: 1, mail: 2, tel: 3 },
}

// the error names no value, so the count decides whether one field can be
// named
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
 * rank is the third value of the failing row in DETAIL (postgres or max_watch).
 * Only the second could hold a comma, and no work field or genre name does, so
 * commas in later values are harmless.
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

// max_watch reports a cap as hint "maximum exceeded", the cap itself in DETAIL
const reachedMaximum = (error: unknown): number | undefined => {
  if (hintOf(error) !== "maximum exceeded") {
    return undefined
  }
  const maximum = Number(detailValue(error, "maximum"))
  return Number.isInteger(maximum) ? maximum : undefined
}

const abortedTransactionCode = "25P02"

// refused because an earlier statement in the transaction failed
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
    // tells nothing about this write, and the earlier failure is logged already
    if (hasAbortedTransactionCode(error)) {
      return [new DataBaseError(internalServerError, { cause: error })]
    }
    // the one place the driver error is wrapped, so any DataBaseError in a
    // Result is safe to print; several suspects make the message ask for all
    const domain = violatedDomain(error)
    const several = domain
      ? domainValueCount(nameType, values, domain) > 1
      : false
    // a domain violation names no column
    const columns = domain ? [] : await failedColumns(error, table)
    // rank is 1-based; a domain violation has no DETAIL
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

// only repeats that something earlier failed, so it names no field
const isAbortedTransaction = (error: Error): boolean =>
  hasAbortedTransactionCode(error.cause)

/**
 * updateSettings cannot know the form field, as one write serves several.
 * Pass `formRowOf` when rows were left out of the array written; a position it
 * cannot place marks no row.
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
