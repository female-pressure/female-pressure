import type {
  MaxCatalogLimits,
  CatalogInterval,
  MaxCatalogEntry,
} from "@/interfaces/models/maxCatalog"

import { runQuery, runUpdateQuery, fetchOne } from "../db"

const getMaxCatalog = async (): Promise<MaxCatalogLimits> => {
  const query = `
    SELECT (array_agg(maximum) filter (WHERE TYPE = 'alias'))[1] AS aliases
      , (array_agg(maximum) filter (WHERE TYPE = 'band'))[1] AS bands
      , (array_agg(maximum) filter (WHERE TYPE = 'affiliation'))[1] AS affiliations
      , (array_agg(maximum) filter (WHERE TYPE = 'link'))[1] AS links
      , (array_agg(maximum) filter (WHERE TYPE = 'booking_contact'))[1] AS booking_contacts
      , (array_agg(maximum) filter (WHERE TYPE = 'work field'))[1] AS work_fields
      , (array_agg(maximum) filter (WHERE TYPE = 'music genre'))[1] AS genres
      , (array_agg(maximum) filter (WHERE TABLE_NAME = 'geo_conn'))[1] AS locations
      , (array_agg(maximum) filter (WHERE TYPE = 'join_work_fields'))[1] AS join_work_fields
    FROM max_catalog
  `
  const result = await runQuery<MaxCatalogLimits>(query)
  return result[0]
}

const getMaxCatalogInterval = async (
  tableName: string,
  type: string
): Promise<CatalogInterval> => {
  const query = `
    SELECT EXTRACT(YEAR FROM interval) * 12 + EXTRACT(MONTH FROM interval) AS months
         , EXTRACT(DAY FROM interval) AS days
         , EXTRACT(HOUR FROM interval) * 60 + EXTRACT(MINUTE FROM interval) AS minutes
      FROM max_catalog
     WHERE table_name = $1
       AND type = $2
  `
  const result = await runQuery<{
    months: string
    days: string
    minutes: string
  }>(query, [tableName, type])
  const row = await fetchOne(result)
  if (!row) {
    throw new Error(`max_catalog: no entry for ${tableName}/${type}`)
  }
  return {
    months: Number(row.months),
    days: Number(row.days),
    minutes: Number(row.minutes),
  }
}

/**
 * Every max_catalog row as stored: composite key (table_name, type) plus the
 * one value column that is set. The check constraint guarantees maximum XOR
 * interval; interval is returned as text so postgres-interval objects never
 * leak into the admin form.
 */
const getMaxCatalogEntries = async (): Promise<MaxCatalogEntry[]> => {
  const query = `
    SELECT m.table_name
         , m.type
         , m.maximum
         , m.interval::text AS interval
      FROM max_catalog m
     ORDER BY m.table_name, m.type
  `
  return await runQuery<MaxCatalogEntry>(query)
}

const updateMaxCatalogMaximum = async (
  tableName: string,
  type: string,
  maximum: number
): Promise<boolean> => {
  const query = `
    UPDATE max_catalog
       SET maximum = $3
     WHERE table_name = $1
       AND type = $2
       AND interval IS NULL
  `
  const rowCount = await runUpdateQuery(query, [tableName, type, maximum])
  return rowCount === 1
}

const updateMaxCatalogInterval = async (
  tableName: string,
  type: string,
  interval: string
): Promise<boolean> => {
  const query = `
    UPDATE max_catalog
       SET interval = $3::interval
     WHERE table_name = $1
       AND type = $2
       AND maximum IS NULL
  `
  const rowCount = await runUpdateQuery(query, [tableName, type, interval])
  return rowCount === 1
}

export {
  getMaxCatalog,
  getMaxCatalogInterval,
  getMaxCatalogEntries,
  updateMaxCatalogMaximum,
  updateMaxCatalogInterval,
}
