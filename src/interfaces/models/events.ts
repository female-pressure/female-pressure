interface Artist {
  slug: string
  artist: string
  delimiter: string
}

interface Events {
  date: string
  event: string
  location: string
  loc_link: string
  city: string
  info: string
  info_link: string
  start_word: string
  lineup: Artist[]
}

export default Events
