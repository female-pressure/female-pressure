import { runQuery } from "../db"
import type Events from "../../interfaces/models/events"

const getEvents = async (): Promise<Events[]> => {
  const query = `
      select e.date, e.event, e.location, e.loc_link, e.city, e.info, e.info_link,
        concat(start_word || ' ', a.lineup) as lineup
      from events e
      left join (
        select date, event, location,
          string_agg(concat(artist, delimiter), '') as lineup
        from (
          select date, event, location, artist, delimiter
          from eventartists
          order by date, event, location, rank
        ) x
        group by date, event, location
      ) a using (date, event, location);
    `

  return await runQuery(query)
}

export { getEvents }
