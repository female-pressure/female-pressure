/*
function to update the settings for display_name, alias, band, affiliation,
booking_contact, link, work field, music genre, location.

parameters:
1) int - member_id
2) p_table text - names|fieldsgenres_conn|geo_conn
3) p_type text - different types per p_table, from max_catalog.type
	a) names - display_name, alias, band, affiliation, booking_contact, link
	b) fieldsgenres_conn - work field, music genre
	c) geo_conn - all
4) p_arr - an array of the new values for the given table and type. posible values are
	a) delete all, for tables names and fieldsgenres_conn (and the given type): null::text[]
	b) delete all, for table geo_conn: null::integer[] -> can currently not succeede, one record is required
	c) insert/update names, display_name: array[display_name]
	d) insert/update/delete names, booking_contact: array[[name1, web_link1, email1, phone1, region_project1],[name2, ...], ...]
		-> the array for booking_contact contains sub-arrays where each must have 5 items. these items may contain null values.
	e) insert/update/delete names, link: array[web_link1, web_link2, ...]
	f) insert/update/delete names, any other type: array[name1, name2, ...]
	g) insert/update/delete fieldsgenres_conn, both types: array[name1, name2, ...]
	g) insert/update geo_conn, all: array[geo_id1, geo_id2, ...]

return values - to inform about soft errors. if the app ignores a soft error, the statement will not succeede
1)	err_type text - a code for the app to properly react to the soft error
	a) min|max - min currently 1, set on delete all if at least 1 record must exist. max if max_catalog.maximum is exceeded
	b) block_until - the date until an update of the display_name (causing a slug update) is prohibited, if the date lies in the future
	c) not_unique|not_unique_link - if the values (name/geo_id or web_link) are not unique within the type
	d) not_unique_dn - if the display_name causes the unique violation together with aliases
2)	err_min_max smallint - for err_types min|max. if max it's the max_catalog.maximum, else for min currently 1
3)	err_until timestamp with timezone - for err_type = block_until. the date until this update/insert is blocked
4)	err_ind smallint[] - for err_type not_unique|not_unique_link|not_unique_dn. 1 based array of the ranks of the affected rows. rank of the alias item for not_unique_dn
hard checks: IN parameters must meet the description above. names in p_arr for types "work field" and "music genre" must match the type
soft checks: only the error OUT parameters are set, no insert/update/delete, no db error
invocation: select * from update_settings(p_id, p_table, p_type, p_arr); -- with the required data types, returns record of out parameters
*/
import { runQuery, DataBaseError } from "../db"

type UpdateSettingsErrorCode =
  | "min"
  | "max"
  | "block_until"
  | "not_unique"
  | "not_unique_link"
  | "not_unique_dn"

abstract class UpdateSettingsError extends Error {
  public code: UpdateSettingsErrorCode
  minMax?: number
  fieldIndex?: number

  constructor(
    code: UpdateSettingsErrorCode,
    minMax?: number,
    fieldIndex?: number
  ) {
    super()
    this.code = code
    this.minMax = minMax
    this.fieldIndex = fieldIndex
  }
}

class MinError extends UpdateSettingsError {
  constructor(minMax: number) {
    super("min", minMax)
  }
}

class MaxError extends UpdateSettingsError {
  constructor(minMax: number) {
    super("max", minMax)
  }
}

class NotUniqueError extends UpdateSettingsError {
  constructor(fieldIndex: number) {
    super("not_unique", fieldIndex)
  }
}

class BlockedUntilError extends UpdateSettingsError {
  public blockedUntil: Date

  constructor(blockedUntil: string) {
    super("block_until")
    this.blockedUntil = new Date(blockedUntil)
  }

  public get message(): string {
    const datestring = this.blockedUntil.toDateString()
    return `the change would result in a different profile url. your profile url cannot be changed until ${datestring}.`
  }
}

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
  const query = `
       SELECT err_type AS code
            , err_min_max as min_max
            , err_ind as field_index
         FROM update_settings(
              $1::integer
              , $2 
              , $3 
              , $4::${valueType}
    )`
  const result = await runQuery<{
    code: string
    min_max: number
    field_index: number
  }>(query, [memberId, table, nameType, values])

  if (!result) {
    return [new DataBaseError("no result returned from update_settings()")]
  }

  return result.map((row) => {
    switch (row.code) {
      case "min":
        return new MinError(row.min_max)
      case "max":
        return new MaxError(row.min_max)
      case "not_unique":
        return new NotUniqueError(row.field_index)
      default:
        return new Error("unknown error type")
    }
  })
}

export {
  BlockedUntilError,
  MinError,
  MaxError,
  NotUniqueError,
  UpdateSettingsError,
  updateSettings,
}
