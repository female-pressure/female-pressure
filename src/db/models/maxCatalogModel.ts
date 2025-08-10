import type { MaxCatalogLimits } from "../../interfaces/models/maxCatalog"

import { runQuery } from "../db"

const getMaxCatalog = async (): Promise<MaxCatalogLimits> => {
  const query = `
    SELECT 
      (SELECT maximum FROM max_catalog WHERE type = 'alias') as aliases,
      (SELECT maximum FROM max_catalog WHERE type = 'band') as bands,
      (SELECT maximum FROM max_catalog WHERE type = 'affiliation') as affiliations,
      (SELECT maximum FROM max_catalog WHERE type = 'link') as links,
      (SELECT maximum FROM max_catalog WHERE type = 'booking_contact') as booking_contacts,
      (SELECT maximum FROM max_catalog WHERE type = 'work field') as work_fields,
      (SELECT maximum FROM max_catalog WHERE type = 'music genre') as genres,
      (SELECT maximum FROM max_catalog WHERE table_name = 'geo_conn') as locations
  `
  const result = await runQuery<MaxCatalogLimits>(query)
  return result[0]
}

export { getMaxCatalog }
