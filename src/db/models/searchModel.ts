/*
 * searchModel.js
 * Functions to handle interactions between database and request handlers
 * for member searching and filtering
 */

import type {
  Continent,
  Genres,
  WorkFields,
  Location,
  Member,
  MemberSearchResult,
  SortOrder,
} from "@/interfaces/models/search"

import { runQuery } from "../db"

const getMemberCount = async function (): Promise<number> {
  const queryString = `
   SELECT COUNT(*) as member_count
     FROM fp_admin.members
    WHERE member_status >= 'member'
  `
  const result = await runQuery<{ member_count: number }>(queryString)
  return result[0].member_count
}

const getMembersPerCountry = async function (): Promise<
  Array<{ id: string; value: number }>
> {
  const queryString = `
   SELECT g.iso2 as id
        , COUNT(DISTINCT m.member_id) as value
     FROM members m
     JOIN geo_conn gc ON gc.member_id = m.member_id
     JOIN geo.geo_v g ON g.geo_id = gc.geo_id
    WHERE member_status >= 'member'
 GROUP BY g.iso2
  `
  return await runQuery(queryString)
}

const getGenres = async function (): Promise<Genres> {
  const queryString = `
SELECT json_object_agg(
         parent,
         names
     ) AS genres
  FROM (
    SELECT parent, json_agg(name ORDER BY name) AS names
    FROM fieldsgenres_v
    WHERE parent IS NOT NULL
    AND parent != 'music genre'
    AND path[1] = 'music genre'
    GROUP BY parent
) subquery
`

  const result = await runQuery<{ genres: Genres }>(queryString)
  const { genres } = result[0]
  return genres
}

const getWorkFields = async function (): Promise<WorkFields> {
  const queryString = `
SELECT json_object_agg(
    parent,
    names
) AS workFields
FROM (
    SELECT parent, json_agg(name ORDER BY name) AS names
    FROM fieldsgenres_v
    WHERE parent IS NOT NULL
    AND parent != 'work field'
    AND path[1] = 'work field'
    GROUP BY parent
) subquery;
`

  const result = await runQuery<{ workfields: WorkFields }>(queryString)
  const { workfields } = result[0]
  return workfields
}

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

const findMembersByTerm = async function (
  term: string,
  filters: {
    genreCategory: string[]
    genre: string[]
    workfield: string[]
    continent: string[]
    country: string[]
    city: string[]
  },
  offset: number,
  limit: number,
  order?: SortOrder,
  searchingMemberId?: string
): Promise<MemberSearchResult> {
  const values: Array<string | string[]> = [offset.toString(), limit.toString()]
  const orderBy =
    searchingMemberId && order == "followed"
      ? "followed desc, n.name"
      : term
        ? "m.sorter, n.name"
        : "n.name"
  const filterJoins = []

  let selectFrom = "members"
  let joins = baseJoins
  let select = baseSelect
  let nextDollar = 3

  if (term) {
    values.push(term)
    selectFrom = `(${searchSubselect(nextDollar)})`
    nextDollar++
  }
  if (filters.genre.length > 0 || filters.genreCategory.length > 0) {
    values.push(filters.genre)
    if (filters.genreCategory.length > 0) {
      const genreDollar = nextDollar
      values.push(filters.genreCategory)
      nextDollar++
      filterJoins.push(genreCategoryFilterJoin(genreDollar, nextDollar))
    } else {
      filterJoins.push(genreFilterJoin(nextDollar))
    }
    nextDollar++
  }
  if (filters.workfield.length > 0) {
    values.push(filters.workfield)
    filterJoins.push(workfieldFilterJoin(nextDollar))
    nextDollar++
  }
  if (
    filters.continent.length > 0 ||
    filters.country.length > 0 ||
    filters.city.length > 0
  ) {
    values.push(filters.continent)
    values.push(filters.country)
    values.push(filters.city)
    filterJoins.push(
      locationFilterJoin(nextDollar, nextDollar + 1, nextDollar + 2)
    )
    nextDollar += 3
  }
  // ignore member id parameter for count query
  const countValues = [...values]

  if (searchingMemberId) {
    values.push(searchingMemberId)
    joins = baseJoins + followerJoin(nextDollar)
    select = baseSelect + followerSelect
    nextDollar++
  }

  const searchQueryString = `
      ${select}
      FROM ${selectFrom} m
           ${filterJoins.join(" ")}
           ${joins}
  ORDER BY ${orderBy}
    OFFSET $1::bigint
     LIMIT $2::bigint
  `

  const time = Date.now()
  const results = await runQuery<Member>(searchQueryString, values)
  // eslint-disable-next-line no-console
  console.log("memberSearch search query", Date.now() - time, "ms")

  const time2 = Date.now()
  const countQueryString = `
    SELECT COUNT(DISTINCT m.member_id) as total, $1::bigint, $2::bigint
      FROM ${selectFrom} m
           ${filterJoins.join(" ")}
  `
  const { total } = (
    await runQuery<{ total: number }>(countQueryString, countValues)
  )[0]
  // eslint-disable-next-line no-console
  console.log("memberSearch count query", Date.now() - time2, "ms")
  return { total, results }
}

const baseSelect = `
    SELECT n.name
         , m.slug
         , m.year_deceased
         , a.aliases
         , b.bands
         , lower(g.name || ' – ' || g.country) AS primary_location
         , lower(g2.name || ' – ' || g2.country) AS secondary_location
         , lower(g3.name || ' – ' || g3.country) AS tertiary_location
         , u.musicgenres
         , w.workfields
`

const searchSubselect = (dollar: number) => `
            SELECT m.member_id
                 , m.slug
                 , m.year_deceased
                 , 0 AS sorter
              FROM members m
              JOIN names n
                   ON n.member_id = m.member_id
                   AND n.name_type = 'display_name'::name_type
             WHERE n.name ILIKE '%' || $${dollar} || '%'
                   AND m.member_status > 'applicant'

             UNION

            SELECT m.member_id
                 , m.slug
                 , m.year_deceased
                 , 1 as sorter
              FROM members m
              JOIN names n
                   ON n.member_id = m.member_id
                   AND (
                       n.name_type = 'alias'::name_type
                       OR n.name_type = 'band'::name_type
                   )
             WHERE n.name ILIKE '%' || $${dollar} || '%'
                   AND m.member_status > 'applicant'

             UNION

            SELECT m.member_id
                 , m.slug
                 , m.year_deceased
                 , 2 as sorter
              FROM members m
              JOIN geo_conn gc
                   ON gc.member_id = m.member_id
              JOIN geo.geo_v g on g.geo_id = gc.geo_id
             WHERE (
                      g.name ILIKE '%' || $${dollar} || '%'
                      OR g.search_name ILIKE '%' || $${dollar} || '%'
                      OR g.country ILIKE  '%' || $${dollar} || '%'
                      OR g.continent ILIKE  '%' || $${dollar} || '%'
                   )
                   AND m.member_status > 'applicant'

             UNION

            SELECT m.member_id
                 , m.slug
                 , m.year_deceased
                 , 3 as sorter
              FROM members m
              JOIN fieldsgenres_conn c
                   ON m.member_id = c.member_id
              JOIN fieldsgenres_v f
                   ON f.name = c.name
                   AND f.path[1] IN ('music genre', 'work field')
                   AND f.connectable = true
             WHERE (
                     f.name ILIKE '%' || $${dollar} || '%'
                     OR f.parent ILIKE '%' || $${dollar} || '%'
                   )
                   AND m.member_status > 'applicant'
`

const baseJoins = `
      JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'::name_type
      JOIN geo_conn gc
           ON gc.member_id = m.member_id
           AND gc.rank = 1
      JOIN geo.geo_v g on g.geo_id = gc.geo_id
 LEFT JOIN geo_conn gc2
           ON gc2.member_id = m.member_id
           AND gc2.rank = 2
 LEFT JOIN geo.geo_v g2 on g2.geo_id = gc2.geo_id
 LEFT JOIN geo_conn gc3
           ON gc3.member_id = m.member_id
           AND gc3.rank = 3
 LEFT JOIN geo.geo_v g3 on g3.geo_id = gc3.geo_id
      JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.name) as workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) w ON w.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSONB_AGG(c.name ORDER BY c.name) as musicgenres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'music genre'
        GROUP BY c.member_id
          ) u ON u.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY name) AS aliases
            FROM names
           WHERE name_type = 'alias'::name_type
        GROUP BY member_id
          ) a ON a.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
              , JSON_AGG(name ORDER BY name) AS bands
            FROM names
           WHERE name_type = 'band'::name_type
        GROUP BY member_id
          ) b ON b.member_id = m.member_id
`

const followerJoin = (dollar: number) => `
 LEFT JOIN follows f
           ON f.being_followed_id = m.member_id
           AND f.follower_id = $${dollar}::integer
`

const followerSelect = `
         , f.being_followed_id IS NOT NULL AS followed
`

const genreFilterJoin = (dollar: number) => `
      JOIN (
        SELECT DISTINCT fc.member_id
        FROM fieldsgenres_conn fc 
        JOIN fieldsgenres_v fg ON fg.name = fc.name
             AND fg.path[1] = 'music genre'
             AND fc.name = ANY($${dollar})
      ) gg ON gg.member_id = m.member_id
`

const genreCategoryFilterJoin = (dollar_1: number, dollar_2: number) => `
      JOIN (
        SELECT DISTINCT fc.member_id
        FROM fieldsgenres_conn fc 
        JOIN fieldsgenres_v fg ON fg.name = fc.name
             AND fg.path[1] = 'music genre'
             AND (
               fg.path[2] = ANY($${dollar_2})
               OR 
               fc.name = ANY($${dollar_1})
             )
      ) gg ON gg.member_id = m.member_id
`

const workfieldFilterJoin = (dollar: number) => `
      JOIN (
        SELECT DISTINCT fc.member_id
        FROM fieldsgenres_conn fc
        JOIN fieldsgenres_v fg ON fg.name = fc.name
             AND fg.path[1] = 'work field'
             AND fc.name = ANY($${dollar})
      ) fg ON fg.member_id = m.member_id
`

const locationFilterJoin = (
  continentDollar: number,
  countryDollar: number,
  cityDollar: number
) => `
      JOIN (
        SELECT DISTINCT gc.member_id
        FROM geo_conn gc
        JOIN geo.geo_v gv ON gv.geo_id = gc.geo_id
             AND (
               gv.geo_id = ANY($${cityDollar})
               OR
               gv.iso2 = ANY($${countryDollar})
               OR
               gv.continent IN (
                 SELECT continent
                   FROM geo.continents gc
                  WHERE gc.cont_code = ANY($${continentDollar})
               )
             )
      ) lg ON lg.member_id = m.member_id
`

const findLocationsByTerm = async (
  term: string,
  limit: number
): Promise<Location[]> => {
  performance.mark("location-search-started")
  const queryString = `
    SELECT g.geo_id
         , lower(g.name) AS name
         , lower(g.country) AS country 
      FROM (
            SELECT gv.geo_id
                 , gv.name
                 , gv.country
                 , gv.population
              FROM geo.geo_v gv
             WHERE gv.f_code IN ('PPL', 'PPLA', 'PPLA2', 'PPLA3', 'PPLA4', 'PPLA5', 'PPLC')
                   AND (
                     lower(gv.name) = lower($1)
                     OR gv.search_name = lower($1)
                   )

          UNION

            SELECT gv.geo_id
                 , gv.name
                 , gv.country
                 , gv.population
              FROM geo.geo_v gv
             WHERE gv.f_code IN ('PPL', 'PPLA', 'PPLA2', 'PPLA3', 'PPLA4', 'PPLA5', 'PPLC')
                   AND (
                     gv.name ILIKE $1 || '%'
                     OR gv.search_name ILIKE $1 || '%'
                   )
         ) AS g
  ORDER BY g.population DESC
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

export {
  baseSelect,
  baseJoins,
  findMembersByTerm,
  findLocationsByTerm,
  getMemberCount,
  getMembersPerCountry,
  getGenres,
  getLocations,
  getWorkFields,
}
