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
import { databaseErrorMessage } from "@/lib/validation/databaseErrors"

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
    // wrap here, at the one place the raw driver error is caught, so every
    // DataBaseError travelling in a Result is safe to print
    return [new DataBaseError(databaseErrorMessage(error), { cause: error })]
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
  (error.cause as { code?: unknown } | undefined)?.code === "25P02"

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
        })
      : error
  )

export { forField, isAbortedTransaction, updateSettings }
