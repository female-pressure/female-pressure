/*
using the update_settings postgres procedure to update historized member attributes
in associated tables.
display_name, alias, band, affiliation, booking_contact, link, work_field,
genre, location.

see the procedures source code in db/sources/p_update_settings or in the
postgres shell with the command:

  \df+ update_setting

*/
import { runQuery, DataBaseError } from "../db"

async function updateSettings(
  memberId: string,
  table: "names" | "geo_conn" | "fieldsgenres_conn",
  nameType:
    | "alias"
    | "band"
    | "affiliation"
    | "booking_contact"
    | "link"
    | "music genre"
    | "work field"
    | "all",
  values: string[] | number[] | (string | null)[][] | null
): Promise<Error[]> {
  const valueType = table === "geo_conn" ? "integer[]" : "text[]"
  const query = `CALL update_settings($1::integer, $2, $3, $4::${valueType})`
  let result
  try {
    result = await runQuery<{
      code: string
      min_max: number
      field_index: number
    }>(query, [memberId, table, nameType, values])
  } catch (error: unknown) {
    return [error as Error]
  }

  if (!result) {
    return [new DataBaseError("no result returned from update_settings()")]
  }
  return []
}

export { updateSettings }
