import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import { runQuery, fetchOne } from "../db"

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
    FROM max_catalog
  `
  const result = await runQuery<MaxCatalogLimits>(query)
  return result[0]
}

const getMaxCatalogInterval = async (
  tableName: string,
  type: string
): Promise<number> => {
  const query = `
    SELECT EXTRACT(EPOCH FROM interval) / 60 AS minutes
      FROM max_catalog
     WHERE table_name = $1
       AND type = $2
  `
  const result = await runQuery<{ minutes: string }>(query, [tableName, type])
  const row = await fetchOne(result)
  if (!row) {
    throw new Error(`max_catalog: no entry for ${tableName}/${type}`)
  }
  return Math.round(Number(row.minutes))
}

export { getMaxCatalog, getMaxCatalogInterval }
