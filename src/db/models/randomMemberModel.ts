import { runQuery } from "../db"
import type Artist from "../../interfaces/models/artist"

const getRandomMember = async (): Promise<Artist> => {
  const query = `
    SELECT n.name as display_name
         , lower(g.name || ' - ' || g.country) as location
         , u.musicgenres
         , w.workfields
         , a.aliases
         , m.slug
         , m.year_deceased
      FROM (
           SELECT member_id
                , slug
                , year_deceased
            FROM members
           WHERE member_status >= 'member'::member_status
           AND year_deceased IS NOT NULL -- TODO: Remove this after review
           ORDER BY random()
           LIMIT 1
           ) m
      JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'::name_type
      JOIN geo_conn gc
           ON gc.member_id = m.member_id
           AND gc.rank = (
             SELECT min(rank)
               FROM geo_conn c
              WHERE c.member_id = m.member_id
           )
      JOIN geo.geo_v g
           ON g.geo_id = gc.geo_id
      JOIN (
             SELECT c.member_id
                  , string_agg(c.name, ', ') as workfields
               FROM fieldsgenres_conn c
               JOIN fieldsgenres_v f ON f.name = c.name
              WHERE f.path[1] = 'work field'
           GROUP BY c.member_id
           ) w ON w.member_id = m.member_id
 LEFT JOIN (
             SELECT c.member_id, string_agg(c.name, ', ') as musicgenres
               FROM fieldsgenres_conn c
               JOIN fieldsgenres_v f on f.name = c.name
              WHERE f.path[1] = 'music genre'
           GROUP BY c.member_id
           ) u ON u.member_id = m.member_id
 LEFT JOIN (
             SELECT member_id, string_agg(name, ', ') as aliases
               FROM names
              WHERE name_type = 'alias'::name_type
           GROUP BY member_id
           ) a ON a.member_id = m.member_id
`

  // Run the query and ensure that the result is a single row
  const result = await runQuery<Artist>(query)

  if (result.length < 1) {
    throw new Error("No artist found")
  }

  return result[0]
}

export { getRandomMember }
