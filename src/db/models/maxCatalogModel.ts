import type {
  MaxCatalogLimits,
  CatalogInterval,
  IntervalParts,
  MaxCatalogEntry,
  MaxCatalogUsage,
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

// a check constraint sets maximum or interval, never both; the interval comes
// back as text, so no postgres-interval object reaches the form
const getMaxCatalogEntries = async (): Promise<MaxCatalogEntry[]> => {
  const query = `
    SELECT m.table_name
         , m.type
         , m.maximum
         , m.interval::text AS interval
         , CASE WHEN m.interval IS NULL THEN NULL ELSE
             JSON_BUILD_OBJECT(
               'years',   EXTRACT(YEAR   FROM m.interval)::int
             , 'months',  EXTRACT(MONTH  FROM m.interval)::int
             , 'days',    EXTRACT(DAY    FROM m.interval)::int
             , 'hours',   EXTRACT(HOUR   FROM m.interval)::int
             , 'minutes', EXTRACT(MINUTE FROM m.interval)::int
             , 'seconds', EXTRACT(SECOND FROM m.interval)::int
             ) END AS interval_parts
      FROM max_catalog m
     ORDER BY m.table_name, m.type
  `
  return await runQuery<MaxCatalogEntry>(query)
}

// fills only after a maximum was lowered (max_watch refuses going over); those
// members cannot save their profile until they remove the extras
const membersOverMaximum = async (
  tableName: string,
  type: string
): Promise<number[]> => {
  const query = `
    WITH counts AS (
      SELECT 'names' AS table_name, n.name_type::text AS type, n.member_id, COUNT(*) AS cnt
        FROM names n
       GROUP BY n.name_type, n.member_id
      UNION ALL
      SELECT 'fieldsgenres_conn', v.path[1], c.member_id, COUNT(*)
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v v USING (name)
       GROUP BY v.path[1], c.member_id
      UNION ALL
      SELECT 'geo_conn', 'all', g.member_id, COUNT(*)
        FROM geo_conn g
       GROUP BY g.member_id
    )
    SELECT c.member_id
      FROM counts c
      JOIN max_catalog m ON m.table_name = c.table_name AND m.type = c.type
     WHERE m.maximum IS NOT NULL
       AND c.cnt > m.maximum
       AND c.table_name = $1
       AND c.type = $2
     ORDER BY c.member_id
  `
  const rows = await runQuery<{ member_id: number }>(query, [tableName, type])
  return rows.map((row) => row.member_id)
}

// how many members hold how many per catalog, not who is over a maximum
const getMaxCatalogUsage = async (): Promise<MaxCatalogUsage[]> => {
  const query = `
    WITH counts AS (
      SELECT 'names' AS table_name, n.name_type::text AS type, n.member_id, COUNT(*) AS cnt
        FROM names n
       GROUP BY n.name_type, n.member_id
      UNION ALL
      SELECT 'fieldsgenres_conn', v.path[1], c.member_id, COUNT(*)
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v v USING (name)
       GROUP BY v.path[1], c.member_id
      UNION ALL
      SELECT 'geo_conn', 'all', g.member_id, COUNT(*)
        FROM geo_conn g
       GROUP BY g.member_id
    ), spread AS (
      SELECT table_name, type, cnt, COUNT(*)::int AS members
        FROM counts
       GROUP BY table_name, type, cnt
    )
    SELECT table_name
         , type
         , MAX(cnt)::int AS highest
         , JSON_OBJECT_AGG(cnt, members) AS spread
      FROM spread
     GROUP BY table_name, type
  `
  return await runQuery<MaxCatalogUsage>(query)
}

/**
 * Shows the admin what postgres will store ("90" is a minute and a half), and
 * whether it is positive: postgres takes 0 and negatives, and a zero validity
 * expires every link as it is sent. Invalid syntax throws.
 */
const describeInterval = async (
  value: string
): Promise<{ positive: boolean; parts: IntervalParts }> => {
  const query = `
    SELECT $1::interval > INTERVAL '0' AS positive
         , EXTRACT(YEAR   FROM $1::interval)::int AS years
         , EXTRACT(MONTH  FROM $1::interval)::int AS months
         , EXTRACT(DAY    FROM $1::interval)::int AS days
         , EXTRACT(HOUR   FROM $1::interval)::int AS hours
         , EXTRACT(MINUTE FROM $1::interval)::int AS minutes
         , EXTRACT(SECOND FROM $1::interval)::int AS seconds
  `
  const rows = await runQuery<{ positive: boolean } & IntervalParts>(query, [
    value,
  ])
  const row = rows[0]
  if (!row) {
    throw new Error("the interval could not be read")
  }
  const { positive, ...parts } = row
  return { positive, parts }
}

// null when the other entry doesn't exist or holds a maximum
const compareWithInterval = async (
  value: string,
  tableName: string,
  type: string
): Promise<{ shorter: boolean; longer: boolean; stored: string } | null> => {
  const query = `
    SELECT $1::interval < interval AS shorter
         , $1::interval > interval AS longer
         , interval::text AS stored
      FROM max_catalog
     WHERE table_name = $2
       AND type = $3
       AND interval IS NOT NULL
  `
  return await fetchOne(
    await runQuery<{ shorter: boolean; longer: boolean; stored: string }>(
      query,
      [value, tableName, type]
    )
  )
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
  getMaxCatalogUsage,
  membersOverMaximum,
  describeInterval,
  compareWithInterval,
  updateMaxCatalogMaximum,
  updateMaxCatalogInterval,
}
