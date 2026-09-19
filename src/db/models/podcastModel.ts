import { runQuery, runUpdateQuery } from "../db"
import { rowVersionSql, type SaveOutcome } from "../rowVersion"
import type Podcast from "@/interfaces/models/podcast"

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

interface PodcastImport {
  cover: string
  // both together or neither: a covers-only run leaves the text alone
  description_html?: string
  tracklist?: string[]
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

// withVersion for the admin page only: the public podcast page has no use for
// the row versions
const podcastItems = async ({
  withVersion = false,
}: { withVersion?: boolean } = {}): Promise<Podcast[]> => {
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
  ${withVersion ? `, ${rowVersionSql("p")} AS version` : ""}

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

const podcastLink = async (
  number: number,
  isSpecial: boolean
): Promise<string | null> => {
  const rows = await runQuery<{ podcast_link: string | null }>(
    `SELECT podcast_link
       FROM fp_admin.podcasts
      WHERE number = $1 AND is_special = $2`,
    [number, isSpecial]
  )
  return rows[0]?.podcast_link ?? null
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
  podcast: PodcastUpdate,
  version: string
): Promise<SaveOutcome> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE fp_admin.podcasts p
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
  AND ${rowVersionSql("p")} = $12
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
      version,
    ]
  )

  if (rowCount === 1) {
    return "saved"
  }
  return (await podcastExists(originalNumber, originalIsSpecial))
    ? "changed"
    : "gone"
}

/*
 * What a re-import from SoundCloud is allowed to overwrite, and nothing else.
 * member_id, recording_artist, special_title, comment and podcast_link are in
 * neither statement, so a re-fetch cannot lose the editorial work on a row the
 * way updatePodcast would.
 */
const updatePodcastImport = async (
  number: number,
  isSpecial: boolean,
  imported: PodcastImport
): Promise<boolean> => {
  const rowCount =
    imported.description_html === undefined || imported.tracklist === undefined
      ? await runUpdateQuery(
          `
UPDATE fp_admin.podcasts
SET
  cover = $1
WHERE number = $2 AND is_special = $3
          `,
          [imported.cover, number, isSpecial]
        )
      : await runUpdateQuery(
          `
UPDATE fp_admin.podcasts
SET
  cover = $1,
  description_html = $2,
  tracklist = $3
WHERE number = $4 AND is_special = $5
          `,
          [
            imported.cover,
            imported.description_html,
            imported.tracklist,
            number,
            isSpecial,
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
  podcastLink,
  insertPodcast,
  updatePodcast,
  updatePodcastImport,
  deletePodcast,
}
