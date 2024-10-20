import { runQuery } from "../db"
import type Events from "../../interfaces/models/events"

const getEvents = async (): Promise<Events[]> => {
  const query = `
      SELECT json_agg(
          json_build_object(
              'event', event,
              'date', date,
              'location', location,
              'loc_link', loc_link,
              'city', city,
              'info', info,
              'info_link', info_link,
              'start_word', start_word
          )
      ) AS events
      FROM events
    `

  return await runQuery(query)
}

export { getEvents }
