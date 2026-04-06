interface Podcast {
  number: number
  is_special: boolean
  special_title: string | null
  podcast_link: string | null
  description_html: string
  tracklist: string[]
  comment: string | null
}

export default Podcast
