/*
 * searchModel.js
 * Functions to handle interactions between database and request handlers
 * for member searching and filtering
 */

import type {
  Genres,
  WorkFields,
  Member,
  MemberSearchResult,
  SortOrder,
  AdminMemberSearchOption,
} from "@/interfaces/models/search"

import { runQuery } from "../db"

async function getMemberCount(): Promise<number> {
  const queryString = `
   SELECT COUNT(*) as member_count
     FROM fp_admin.members
    WHERE member_status >= 'member'
  `
  const result = await runQuery<{ member_count: number }>(queryString)
  return result[0].member_count
}

async function findAdminMembersByName(
  term: string
): Promise<AdminMemberSearchOption[]> {
  return await runQuery<AdminMemberSearchOption>(
    `
SELECT
  m.member_id,
  display_name.name AS display_name,
  m.slug
FROM members m
JOIN names display_name
  ON display_name.member_id = m.member_id
  AND display_name.name_type = 'display_name'
WHERE m.member_status >= 'member'
  AND EXISTS (
    SELECT 1
    FROM names searchable_name
    WHERE searchable_name.member_id = m.member_id
      AND searchable_name.name_type IN ('display_name', 'alias', 'band')
      AND (
        searchable_name.search_name LIKE '%' || lt_unaccent($1) || '%'
        OR searchable_name.flat_name LIKE '%' || lt_unaccent_flat($1) || '%'
      )
  )
ORDER BY
  CASE
    WHEN display_name.search_name = lt_unaccent($1) THEN 0
    WHEN display_name.flat_name = lt_unaccent_flat($1) THEN 1
    WHEN display_name.search_name LIKE lt_unaccent($1) || '%' THEN 2
    WHEN display_name.flat_name LIKE lt_unaccent_flat($1) || '%' THEN 3
    ELSE 4
  END,
  display_name.search_name
LIMIT 10
    `,
    [term]
  )
}

async function getMembersPerCountry(): Promise<
  Array<{ id: string; value: number }>
> {
  const queryString = `
   SELECT g.iso2 as id
        , COUNT(DISTINCT m.member_id) AS value
     FROM members m
     JOIN geo_conn gc
          ON gc.member_id = m.member_id
     JOIN geo.geo_v g
          ON g.geo_id = gc.geo_id
    WHERE m.member_status >= 'member'
 GROUP BY g.iso2
  `
  return await runQuery(queryString)
}

async function getGenres(opts?: { connected: boolean }): Promise<Genres> {
  // When `connected` is set we only show genres a member has actually selected —
  // like getWorkFields, built from EXISTS semi-joins so nothing fans out.
  //
  // Genres differ from work fields in that a category is itself selectable, and
  // the tree exposes two distinct filters for it: ticking the category header
  // matches everyone in that family (bare category OR any subgenre), while the
  // category injected as its own child matches only members who explicitly chose
  // the bare category (e.g. "techno"). Both are wanted, so we emit the category
  // as a child too — but only when the bare category is actually selected by
  // someone, so we never offer a filter that matches nobody. A category appears
  // whenever it has a selected subgenre or the bare category itself is selected.
  //
  // The full catalog (no opts) skips the injection: consumers that want the
  // category offered as its own child pass injectParentAsChildren to FilterTree
  // instead (the admin members filter does). It does list every category,
  // including ones with no genres in them yet, so a category created on the
  // edit music genres page can be selected right away rather than staying
  // invisible until it has a child.
  const connectedGenres = `
        SELECT parent, JSON_AGG(name ORDER BY name) AS names
          FROM (
                -- subgenres a member selected, grouped under their category
                SELECT v.parent AS parent, v.name AS name
                  FROM fieldsgenres_v v
                 WHERE v.path[1] = 'music genre'
                   AND v.path[3] IS NOT NULL
                   AND EXISTS (SELECT FROM fieldsgenres_conn c
                                WHERE c.name = v.name)
                 UNION ALL
                -- the category itself, when a member selected the bare category
                SELECT v.name AS parent, v.name AS name
                  FROM fieldsgenres_v v
                 WHERE v.path[1] = 'music genre'
                   AND v.path[2] IS NOT NULL
                   AND v.path[3] IS NULL
                   AND EXISTS (SELECT FROM fieldsgenres_conn c
                                WHERE c.name = v.name)
               ) child_rows
      GROUP BY parent`

  // LEFT JOIN rather than filtering on path[3], so a category with no genres in
  // it still comes back, with an empty child list
  const fullGenres = `
        SELECT cat.name AS parent
             , COALESCE(
                 JSON_AGG(child.name ORDER BY child.name)
                   FILTER (WHERE child.name IS NOT NULL),
                 '[]'::json
               ) AS names
          FROM fieldsgenres_v cat
          LEFT JOIN fieldsgenres_v child
            ON child.parent = cat.name
           AND child.path[1] = 'music genre'
           AND child.path[3] IS NOT NULL
         WHERE cat.path[1] = 'music genre'
           AND cat.path[2] IS NOT NULL
           AND cat.path[3] IS NULL
      GROUP BY cat.name`

  const queryString = `
SELECT JSON_OBJECT_AGG(
         parent,
         names
       ) AS genres
  FROM (
${opts?.connected ? connectedGenres : fullGenres}
     ) subquery
`

  const result = await runQuery<{ genres: Genres }>(queryString)
  const { genres } = result[0]
  return genres
}

async function getWorkFields(opts?: {
  connected: boolean
}): Promise<WorkFields> {
  // When `connected` is set we only want work fields that at least one member
  // has actually selected in their profile.
  //
  // We use an EXISTS semi-join rather than `JOIN fieldsgenres_conn`. That table
  // holds one row per member per selected entry (PK: member_id, name), so a
  // plain JOIN on name multiplies each work field by its number of members —
  // e.g. "consultant" chosen by 300 members becomes 300 identical rows, which
  // JSON_AGG then turns into 300 duplicate children in the dropdown (and 300
  // duplicate-key warnings in React). EXISTS only tests whether *any* matching
  // row exists, so every work field is emitted exactly once no matter how many
  // members selected it. This is why no DISTINCT is required here: the fan-out
  // that DISTINCT used to paper over can no longer happen.
  const connectedFilter = opts?.connected
    ? "AND EXISTS (SELECT FROM fieldsgenres_conn c WHERE c.name = fgv.name)"
    : ""
  const queryString = `

SELECT json_object_agg(
          parent,
          names
     ) AS workFields
  FROM (
        SELECT parent
             , JSON_AGG(fgv.name ORDER BY fgv.name) AS names
          FROM fieldsgenres_v fgv
         WHERE path[3] IS NOT NULL
           AND path[1] = 'work field'
           ${connectedFilter}
      GROUP BY parent
     ) subquery
`

  const result = await runQuery<{ workfields: WorkFields }>(queryString)
  const { workfields } = result[0]
  return workfields
}

async function findMembersByTerm(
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
    searchingMemberId && order == "bookmarked"
      ? "bookmarked desc, n.name"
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
    joins = baseJoins + bookmarkJoin(nextDollar)
    select = baseSelect + bookmarkSelect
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

  const results = await runQuery<Member>(searchQueryString, values)

  const countQueryString = `
    SELECT COUNT(DISTINCT m.member_id) as total, $1::bigint, $2::bigint
      FROM ${selectFrom} m
           ${filterJoins.join(" ")}
  `
  const { total } = (
    await runQuery<{ total: number }>(countQueryString, countValues)
  )[0]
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
            SELECT member_id
                 , slug
                 , year_deceased
                 , MIN(sorter) AS sorter
              FROM (
                  SELECT m.member_id
                       , m.slug
                       , m.year_deceased
                       , CASE
                           WHEN n.search_name LIKE '%' || lt_unaccent($${dollar}) || '%'
                           THEN 0
                           ELSE 1
                         END AS sorter
                    FROM members m
                    JOIN names n
                         ON n.member_id = m.member_id
                         AND n.name_type IN (
                             'display_name'::name_type
                             , 'alias'::name_type
                             , 'band'::name_type
                         )
                   WHERE (
                           n.search_name LIKE '%' || lt_unaccent($${dollar}) || '%'
                           OR n.flat_name LIKE '%' || lt_unaccent_flat($${dollar}) || '%'
                         )
                         AND m.member_status >= 'member'

                   UNION ALL

                  SELECT m.member_id
                       , m.slug
                       , m.year_deceased
                       , 2 AS sorter
                    FROM members m
                    JOIN geo_conn gc
                         ON gc.member_id = m.member_id
                    JOIN geo.geo_v g on g.geo_id = gc.geo_id
                   WHERE (
                           g.search_name LIKE '%' || lt_unaccent($${dollar}) || '%'
                           OR g.country ILIKE  '%' || $${dollar} || '%'
                           OR g.continent ILIKE  '%' || $${dollar} || '%'
                         )
                         AND m.member_status >= 'member'

                   UNION ALL

                  SELECT m.member_id
                       , m.slug
                       , m.year_deceased
                       , 2 AS sorter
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
                         AND m.member_status >= 'member'
                   ) matches
          GROUP BY member_id
                 , slug
                 , year_deceased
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

const bookmarkJoin = (dollar: number) => `
 LEFT JOIN bookmarks bm
           ON bm.bookmark_id = m.member_id
           AND bm.member_id = $${dollar}::integer
`

const bookmarkSelect = `
         , bm.bookmark_id IS NOT NULL AS bookmarked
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
               gv.cont_code = ANY($${continentDollar})
             )
      ) lg ON lg.member_id = m.member_id
`

export {
  baseSelect,
  baseJoins,
  findMembersByTerm,
  getMemberCount,
  getMembersPerCountry,
  getGenres,
  getWorkFields,
  findAdminMembersByName,
}
