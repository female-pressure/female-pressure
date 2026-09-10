import type { Continent } from "@/interfaces/models/search"
import type { Location } from "@/interfaces/Location"

import { runQuery } from "../db"

interface Country {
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
    // an Error rather than a bare Promise.reject(): that rejects with undefined,
    // which leaves instrumentation.ts a line reading "undefined" and error.tsx a
    // digest hashed from nothing.
    throw new Error("no locations found")
  }
  return { continents }
}

interface LocationRow {
  geo_id: string
  name: string
  country: string
}

const findLocationsByTerm = async (term: string): Promise<Location[]> => {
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
  const rows = await runQuery<LocationRow>(queryString, [term])
  return rows.map((row) => ({
    geoId: row.geo_id,
    name: row.name,
    country: row.country,
  }))
}

export { findLocationsByTerm, getCountries, getLocations }
export type { Country }
