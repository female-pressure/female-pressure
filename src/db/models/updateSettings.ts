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

export { updateSettings }
