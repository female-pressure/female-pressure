interface Artist {
  member_id: number | null
  slug: string | null
  artist: string
  delimiter: string | null
  display_name: string | null
}

interface Events {
  date: string
  event: string
  location: string
  loc_link: string | null
  city: string | null
  info: string | null
  info_link: string | null
  start_word: string
  lineup: Artist[]
  // the row's version, from the admin list only [see src/db/rowVersion.ts]
  version?: string
}

export default Events
