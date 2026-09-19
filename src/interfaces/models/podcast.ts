interface Podcast {
  number: number
  is_special: boolean
  special_title: string | null
  member_id: number | null
  member_display_name: string | null
  podcast_link: string | null
  cover: string | null
  description_html: string
  tracklist: string[]
  comment: string | null
  recording_artist: string | null
  slug: string | null
  // the row's version, from the admin list only [see src/db/rowVersion.ts]
  version?: string
}

export default Podcast
