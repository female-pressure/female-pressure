import { runQuery, runUpdateQuery } from "../db"
import type Podcast from "../../interfaces/models/podcast"

interface PodcastInsert {
  number: number
  is_special: boolean
  special_title: string | null
  member_id: number | null
  recording_artist: string
  podcast_link: string | null
  cover: string
  description_html: string
  tracklist: string[]
  comment: string | null
}

interface PodcastUpdate {
  number: number
  is_special: boolean
  special_title: string | null
  member_id: number | null
  recording_artist: string | null
  podcast_link: string | null
  cover: string | null
  description_html: string
  tracklist: string[]
}

const podcastItems = async (): Promise<Podcast[]> => {
  const query = `
SELECT
  p.number,
  p.is_special,
  p.special_title,
  p.member_id,
  member_name.name AS member_display_name,
  p.podcast_link,
  p.cover,
  p.description_html,
  p.tracklist,
  p.comment,
  p.recording_artist,
  m.slug

FROM fp_admin.podcasts p
LEFT JOIN members m ON m.member_id = p.member_id
LEFT JOIN names member_name
  ON member_name.member_id = p.member_id
  AND member_name.name_type = 'display_name'
ORDER BY p.number DESC, p.is_special ASC
  `

  return await runQuery(query)
}

const podcastExists = async (
  number: number,
  isSpecial: boolean
): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT FROM fp_admin.podcasts WHERE number = $1 AND is_special = $2
     ) AS exists`,
    [number, isSpecial]
  )
  return rows[0]?.exists ?? false
}

const podcastMemberExists = async (memberId: number): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT FROM members WHERE member_id = $1 AND member_status >= 'member'
     ) AS exists`,
    [memberId]
  )
  return rows[0]?.exists ?? false
}

const podcastCover = async (
  number: number,
  isSpecial: boolean
): Promise<string | null> => {
  const rows = await runQuery<{ cover: string | null }>(
    `SELECT cover
       FROM fp_admin.podcasts
      WHERE number = $1 AND is_special = $2`,
    [number, isSpecial]
  )
  return rows[0]?.cover ?? null
}

const insertPodcast = async (podcast: PodcastInsert): Promise<void> => {
  await runUpdateQuery(
    `
INSERT INTO fp_admin.podcasts (
  number, is_special, special_title, member_id,
  recording_artist, podcast_link, cover, description_html, tracklist, comment
) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    `,
    [
      podcast.number,
      podcast.is_special,
      podcast.special_title,
      podcast.member_id,
      podcast.recording_artist,
      podcast.podcast_link,
      podcast.cover,
      podcast.description_html,
      podcast.tracklist,
      podcast.comment,
    ]
  )
}

const updatePodcast = async (
  originalNumber: number,
  originalIsSpecial: boolean,
  podcast: PodcastUpdate
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE fp_admin.podcasts
SET
  number = $1,
  is_special = $2,
  special_title = $3,
  member_id = $4,
  recording_artist = $5,
  podcast_link = $6,
  cover = $7,
  description_html = $8,
  tracklist = $9
WHERE number = $10 AND is_special = $11
    `,
    [
      podcast.number,
      podcast.is_special,
      podcast.special_title,
      podcast.member_id,
      podcast.recording_artist,
      podcast.podcast_link,
      podcast.cover,
      podcast.description_html,
      podcast.tracklist,
      originalNumber,
      originalIsSpecial,
    ]
  )

  return rowCount === 1
}

const deletePodcast = async (
  number: number,
  isSpecial: boolean
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM fp_admin.podcasts WHERE number = $1 AND is_special = $2`,
    [number, isSpecial]
  )
  return rowCount === 1
}

export {
  podcastItems,
  podcastExists,
  podcastMemberExists,
  podcastCover,
  insertPodcast,
  updatePodcast,
  deletePodcast,
}
