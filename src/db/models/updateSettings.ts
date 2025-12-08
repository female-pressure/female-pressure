/*
function to update the settings for display_name, alias, band, affiliation,
booking_contact, link, work field, music genre, location.

to see the source code enter the postgres shell and issue the command

  \df+ update_setting

and the documentation in the sync folder

*/
import { runQuery, DataBaseError } from "../db"
import { aliasMatchesDisplayNameError } from "../../lib/validation/errorMessages"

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
    details?: { minMax?: number; fieldIndex?: number }
  ) {
    super()
    this.code = code
    this.minMax = details?.minMax
    this.fieldIndex = details?.fieldIndex
  }
}

class MinError extends UpdateSettingsError {
  constructor(fieldName: string, minMax: number) {
    super("min", { minMax })
    this.message = `${fieldName} length must not be less than ${minMax} characters.`
  }
}

class MaxError extends UpdateSettingsError {
  constructor(fieldName: string, minMax: number) {
    super("max", { minMax })
    this.message = `${fieldName} length must not be greater than ${minMax} characters.`
  }
}

class NotUniqueError extends UpdateSettingsError {
  constructor(fieldName: string, fieldIndex?: number) {
    super("not_unique", { fieldIndex })
    this.message = `${fieldName} must be unique.`
  }
}

class AliasDuplicatesDisplayNameError extends UpdateSettingsError {
  constructor(fieldIndex?: number) {
    super("not_unique_dn", { fieldIndex })
    this.message = aliasMatchesDisplayNameError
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

  return result
    .filter((row) => row.code !== null)
    .map((row) => {
      switch (row.code) {
        case "min":
          return new MinError(nameType, row.min_max)
        case "max":
          return new MaxError(nameType, row.min_max)
        case "not_unique":
          return new NotUniqueError(nameType, row.field_index)
        case "not_unique_dn":
          return new AliasDuplicatesDisplayNameError(row.field_index)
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
