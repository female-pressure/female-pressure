import { runQuery } from "../db"
import type Events from "../../interfaces/models/events"

const events = async (): Promise<Events[]> => {
  const query = `
SELECT
  events,
  json_agg(
    json_build_object(
date,
event,
location,
loc_link,
city,
info,
info_link,
start_word
    )
  ) AS events
FROM events
GROUP BY event
ORDER BY event;
    `

  return await runQuery(query)
}

export { events }
