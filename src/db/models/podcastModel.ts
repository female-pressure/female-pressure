import { runQuery } from "../db"
import type Podcast from "../../interfaces/models/podcast"

const podcastItems = async (): Promise<Podcast[]> => {
  const query = `
SELECT
  number,
  is_special,
  special_title,
  podcast_link,
  description_html,
  tracklist,
  comment

FROM fp_admin.podcasts
ORDER BY number DESC, is_special ASC
  `

  return await runQuery(query)
}

export { podcastItems }
