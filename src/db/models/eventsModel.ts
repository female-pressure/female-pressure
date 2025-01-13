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
         , start_word || ' ' AS start_word
         , a.lineup
      FROM events e
 LEFT JOIN (
        SELECT date 
             , event
             , location
             , jsonb_agg(
                   jsonb_build_object(
                       'artist', artist,
                       'delimiter', delimiter,
                       'member_id', member_id
                   ) ORDER BY rank
               ) AS lineup
          FROM eventartists
      GROUP BY date, event, location
     ) a
     USING (date, event, location)
     `

  return await runQuery(query)
}

export { getEvents }
