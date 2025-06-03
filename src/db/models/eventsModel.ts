import { runQuery } from "../db"
import type Events from "../../interfaces/models/events"

const getEvents = async (): Promise<Events[]> => {
  const query = `
        SELECT to_char(e.date, 'YYYY-MM-DD') as date
             , e.event
             , e.location
             , e.loc_link
             , e.city
             , e.info
             , e.info_link
             , start_word || ' ' AS start_word
             , a.lineup
        FROM events e
        LEFT JOIN (
            SELECT ea.date
                 , ea.event
                 , ea.location
                 , jsonb_agg(
                      jsonb_build_object(
                          'artist', ea.artist,
                          'delimiter', ea.delimiter,
                          'slug', m.slug
                      ) ORDER BY ea.rank
                   ) AS lineup
              FROM eventartists ea
         LEFT JOIN members m
                   ON ea.member_id = m.member_id 
          GROUP BY ea.date
                 , ea.event
                 , ea.location
        ) a USING (date, event, location)
     `

  return await runQuery(query)
}

export { getEvents }
