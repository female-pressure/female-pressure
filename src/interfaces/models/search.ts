type Genres = { [key: string]: string[] }
type WorkFields = { [key: string]: string[] }

interface Continent {
  code: string
  name: string
  countries: Array<{
    iso2: string
    name: string
    cities: Array<{ geo_id: string; name: string }>
  }>
}

interface Location {
  geo_id: string
  name: string
  country: string
}

// a filter panel whose data failed to load, so the search page can say which
// one and with which code instead of taking the whole page to error.tsx
interface UnavailableFilter {
  title: string
  reference: string
}

interface Member {
  bookmarked: boolean | null
  name: string
  slug: string
  aliases: string[] | null
  bands: string[] | null
  primary_location: string
  secondary_location: string | null
  tertiary_location: string | null
  workfields: string[] | null
  musicgenres: string[] | null
  year_deceased?: string | null
  member_status?: string | null
}

type SortOrder = "bookmarked"

interface SearchState {
  term: string
  selectedGenreCategories: string[]
  selectedGenres: string[]
  selectedWorkFields: string[]
  selectedContinents: string[]
  selectedCountries: string[]
  selectedCities: string[]
  page?: number
  pageSize?: PageSize
  order?: SortOrder
}

interface MemberSearchResult {
  total: number
  results: Member[]
}

interface AdminMemberSearchOption {
  member_id: number
  display_name: string
  slug: string
}

interface SitemapMember {
  name: string
  slug: string
}

type PageSize = 10 | 25 | 50 | "all"

export type {
  Continent,
  Location,
  Genres,
  Member,
  PageSize,
  SearchState,
  WorkFields,
  MemberSearchResult,
  SortOrder,
  SitemapMember,
  UnavailableFilter,
  AdminMemberSearchOption,
}
