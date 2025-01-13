interface Item {
  id: string
  label: string
}

type Genres = { [key: string]: string[] }
type WorkFields = { [key: string]: string[] }

interface Locations {
  continents: { code: string; name: string }[]
  countries: { iso2: string; name: string; flag: string; cont_code: string }[]
  cities: { geo_id: number; name: string; iso2: string }[]
}

interface Member {
  followed: boolean | null
  name: string
  slug: string
  aliases: string[] | null
  bands: string[] | null
  primary_location: string
  secondary_location: string | null
  workfields: string[] | null
  genres: string[] | null
}

interface FilterData {
  genres: Genres
  workfields: WorkFields
  locations: Locations
}

interface MemberSearchResult {
  total: number
  results: Member[]
}

type PageSize = 10 | 25 | 50 | 0

export type {
  Locations,
  FilterData,
  Genres,
  Member,
  PageSize,
  WorkFields,
  MemberSearchResult,
}
