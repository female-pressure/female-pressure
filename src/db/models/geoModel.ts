import type { Continent, Location } from "@/interfaces/models/search"

import { log } from "@/lib/log"
import { runQuery } from "../db"

export interface Country {
  iso2: string
  name: string
}

const getCountries = async (): Promise<Country[]> => {
  const queryString = `
    SELECT iso2, country AS name
    FROM geo.countries
    ORDER BY country
  `
  return await runQuery<Country>(queryString)
}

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
        WHERE EXISTS (SELECT FROM geo_conn WHERE geo_id = g.geo_id)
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

const findLocationsByTerm = async (term: string): Promise<Location[]> => {
  performance.mark("location-search-started")
  const queryString = `
    SELECT geo_id
        , name
        , concat(country, ', ' || state_admin) AS country
        , population
    FROM geo.geo_v g
    WHERE search_name LIKE lt_unaccent($1) || '%'
      AND duplicate_rank = 1
    ORDER BY g.population DESC
        , g.name
        , g.country
        , g.state_admin nulls first
 `
  performance.mark("location-search-query-start")
  const result = await runQuery<Location>(queryString, [term])
  performance.mark("location-search-query-finished")

  log(
    performance.measure("location-search-query", {
      start: "location-search-query-start",
      detail: `findLocationsByTerm ${term}`,
      end: "location-search-query-finished",
    })
  )
  return result
}

export { findLocationsByTerm, getCountries, getLocations }
