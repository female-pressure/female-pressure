import { runQuery } from "../db"
import type Podcast from "../../interfaces/models/podcast"

const podcastItems = async (): Promise<Podcast[]> => {
  const query = `
SELECT
  p.number,
  p.is_special,
  p.special_title,
  p.podcast_link,
  p.description_html,
  p.tracklist,
  p.comment,
  p.recording_artist,
  m.slug

FROM fp_admin.podcasts p
LEFT JOIN members m ON m.member_id = p.member_id
ORDER BY p.number DESC, p.is_special ASC
  `

  return await runQuery(query)
}

export { podcastItems }
