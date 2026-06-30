import { runQuery } from "../db"
import type Artist from "../../interfaces/models/artist"

const getRandomMember = async (): Promise<Artist> => {
  const query = `
    SELECT n.display_name
         , g.name || ' - ' || g.country as location
         , wm.musicgenres
         , wm.workfields
         , n.aliases
         , m.slug
         , m.year_deceased
      FROM members m
      JOIN geo_conn gc
           ON gc.member_id = m.member_id
           AND gc.rank = 1
      JOIN geo.geo_v g
           ON g.geo_id = gc.geo_id
      JOIN (
             SELECT c.member_id
                  , string_agg(c.name, ', ' ORDER BY c.name)
                        filter (WHERE f.path[1] = 'work field') AS workfields
                  , string_agg(c.name, ', ' ORDER BY c.name)
                        filter (WHERE f.path[1] = 'music genre') AS musicgenres
               FROM fieldsgenres_conn c
               JOIN fieldsgenres_v f ON f.name = c.name
           GROUP BY c.member_id
           ) wm ON wm.member_id = m.member_id
      JOIN (
             SELECT member_id
                  , string_agg(name, ', ') 
                        filter (WHERE name_type = 'display_name') as display_name
                  , string_agg(name, ', ') 
                        filter (WHERE name_type = 'alias') as aliases
               FROM names
           GROUP BY member_id
           ) n ON n.member_id = m.member_id
     WHERE m.member_id = (select random_id())
`

  // Run the query and ensure that the result is a single row
  const result = await runQuery<Artist>(query)

  if (result.length < 1) {
    throw new Error("No artist found")
  }

  return result[0]
}

export { getRandomMember }
