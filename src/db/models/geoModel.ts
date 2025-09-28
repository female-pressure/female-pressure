import type { Continent, Location } from "@/interfaces/models/search"

import { runQuery } from "../db"

const getLocations = async (): Promise<{ continents: Continent[] }> => {
  const queryString = `
      WITH cities AS (
              SELECT g.iso2
                   , json_build_object(
                       'geo_id', CAST(g.geo_id AS TEXT),
                       'name', LOWER(g.name)
                     ) AS cities
                FROM geo.geo g
                JOIN geo_conn gc ON gc.geo_id = g.geo_id
            GROUP BY g.iso2, g.geo_id
            ORDER BY g.name
         )
         , countries AS (
              SELECT cc.iso2
                   , cc.cont_code AS code
                   , LOWER(cc.country) AS name
                   , json_agg(cities) as cities
                FROM geo.countries cc
                JOIN cities c ON cc.iso2 = c.iso2
            GROUP BY cc.iso2
            ORDER BY cc.country
         )
    SELECT cont_code AS code
         , LOWER(name) AS name
         , json_agg(countries) AS countries
      FROM (
            SELECT ccc.cont_code
                 , ccc.continent AS name
                 , json_agg(
                    json_build_object(
                      'iso2', cc.iso2,
                      'name', cc.name,
                      'cities', cc.cities
                    )
                 ) -> 0 AS countries
              FROM geo.continents ccc
              JOIN countries cc ON ccc.cont_code = cc.code
          GROUP BY ccc.cont_code, cc.name
         ) countries
  GROUP BY code, name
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
    WITH p AS (
      SELECT g.geo_id
           , LOWER(g.name) AS name
           , LOWER(
               CASE
                 WHEN COUNT(*) OVER (PARTITION bY LOWER(g.name), g.country) > 1
                 THEN LOWER(
                   CONCAT(g.country, ', ', g.state_admin)
                 )
                 ELSE LOWER(g.country)
               END
           ) AS country
           , MAX(population) OVER (
              PARTITION BY LOWER(name), country, state_admin
           ) AS max_population
           , g.population
        FROM geo.geo_v AS g
       WHERE f_class IN('P', 'T')
             AND search_name LIKE geo.lt_unaccent($1) || '%'
    )
    SELECT MAX(geo_id) AS geo_id
         , name
         , country
         , population
      FROM p
     WHERE population = max_population
  GROUP BY geo_id
         , name
         , country
         , population
  ORDER BY population DESC
         , name
         , country
     LIMIT $2::bigint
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
