import { runQuery } from "../db"
import type Events from "../../interfaces/models/events"

const getEvents = async (): Promise<Events[]> => {
  const query = `
        SELECT e.date
             , e.event
             , e.location
             , e.loc_link
             , e.city
             , e.info
             , e.info_link
             , e.start_word || ' ' AS start_word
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
                       ) 
                       ORDER BY ea.rank
                    ) AS lineup
             FROM eventartists ea
             LEFT JOIN members m USING (member_id) 
             GROUP BY ea.date
                  , ea.event
                  , ea.location
        ) a USING (date, event, location)
        ORDER BY date
     `

  return await runQuery(query)
}

export { getEvents }
