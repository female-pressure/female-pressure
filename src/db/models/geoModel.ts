import type { Continent, Location } from "@/interfaces/models/search"

import { runQuery } from "../db"

const getLocations = async (): Promise<{ continents: Continent[] }> => {
  const queryString = `
    SELECT cont_code AS code
        , continent AS name
        , json_agg(
            json_build_object(
                'iso2', x.iso2
                , 'name', x.country
                , 'cities', x.cities
            ) ORDER BY country
          ) AS countries
    FROM (
        SELECT cont_code
            , continent
            , iso2
            , country
            , json_agg(
                json_build_object(
                      'geo_id', g.geo_id::text
                    , 'name', g.name
                ) ORDER BY name
             ) AS cities
        FROM geo.geo_v g
        JOIN (SELECT DISTINCT geo_id FROM geo_conn) c USING (geo_id)
        GROUP BY cont_code, continent, iso2, country
    ) x
    GROUP BY code, name
    ORDER BY code
 `
  const continents = await runQuery<Continent>(queryString)
  if (continents.length < 1) {
    return Promise.reject()
  }
  return { continents }
}

const findLocationsByTerm = async (
  term: string,
  limit: number
): Promise<Location[]> => {
  performance.mark("location-search-started")
  const queryString = `
    SELECT geo_id
        , name
        , concat(country, ', ' || state_admin) AS country
        , population
    FROM (
        SELECT geo_id
            , name
            , country
            , state_admin
            , population
            , f_class
            , row_number()
                OVER (PARTITION BY name, country, state_admin
                        ORDER BY population DESC, f_class, geo_id DESC)
        FROM geo.geo_v
        WHERE search_name LIKE lt_unaccent($1) || '%'
    ) x
    WHERE row_number = 1
    ORDER BY population DESC
        , name
        , country
    LIMIT $2
 `
  performance.mark("location-search-query-start")
  const result = await runQuery<Location>(queryString, [term, `${limit}`])
  performance.mark("location-search-query-finished")

  // eslint-disable-next-line no-console
  console.log(queryString)
  // eslint-disable-next-line no-console
  console.log(
    performance.measure("location-search-query", {
      start: "location-search-query-start",
      detail: `findLocationsByTerm ${term}, ${limit}`,
      end: "location-search-query-finished",
    })
  )
  return result
}

export { findLocationsByTerm, getLocations }
