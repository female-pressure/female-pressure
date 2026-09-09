import type {
  Continent,
  PageSize,
  SearchState,
} from "@/interfaces/models/search"
import { UNACCENT_MAP } from "@/lib/unaccentMap.generated"
import type { Link } from "@/interfaces/models/links"
import type Events from "@/interfaces/models/events"
import type Podcast from "@/interfaces/models/podcast"
import type PressReview from "@/interfaces/models/pressReview"

type Locations = {
  continents: Continent[]
}

// the map holds letters only, so nothing in the class needs escaping
const UNACCENT_PATTERN = new RegExp(
  `[${Object.keys(UNACCENT_MAP).join("")}]`,
  "gu"
)

/**
 * Fold a value the way `fp_admin.lt_unaccent` folds it in SQL: trimmed, lower
 * case, unaccented. The NFD strip handles every accent Unicode writes as a
 * separate combining mark; the generated map handles the letters it does not,
 * which postgres's unaccent dictionary does fold (ss for the sharp s, o for
 * the slashed o, ae for the ash). Keeping the two sides in step is what
 * `yarn generate-unaccent-map` is for.
 */
export const normalizeForSearch = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(
      UNACCENT_PATTERN,
      (character) => UNACCENT_MAP[character] ?? character
    )
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

/**
 * normalizeForSearch with every separator dropped, so "dj lag", "DJ-Lag" and
 * "DJ_Lag" all become "djlag" and find each other. The SQL twin is
 * `fp_admin.flat_name`.
 */
export const flattenForSearch = (value: string): string =>
  normalizeForSearch(value).replace(/[^\p{L}\p{N}]+/gu, "")

/**
 * Build a matcher for one search term. Separator-insensitive, except when the
 * term is nothing but separators - "@" has to keep matching email addresses
 * instead of flattening to "" and matching every row.
 */
export const searchTermMatcher = (term: string) => {
  const flatTerm = flattenForSearch(term)
  if (flatTerm) {
    return (value: string): boolean =>
      flattenForSearch(value).includes(flatTerm)
  }
  const needle = normalizeForSearch(term)
  return (value: string): boolean => normalizeForSearch(value).includes(needle)
}

const lcPartialMatch = (a: string, b: string): boolean =>
  normalizeForSearch(a).includes(normalizeForSearch(b))

// --- text search matchers, shared by the admin editors and the public pages ---

// strip html tags to plain text so a description is searchable without matching
// tag/attribute noise; a space keeps adjacent words apart
export const stripHtml = (html: string): string => html.replace(/<[^>]*>/g, " ")

// the needle is already normalized; the haystack still has to be
/**
 * A url with the final label of its host removed, so "example.com/x" becomes
 * "example/x". Bare terms are matched against this: "com" and "org" stop
 * matching the suffix that nearly every url carries, while a host word like
 * "instagram" and anything in the path still match. A regex, not the public
 * suffix list, so "co.uk" loses only the "uk".
 */
const urlWithoutTld = (url: string): string => {
  const parts = /^([a-z][\w+.-]*:\/\/)?([^/?#]*)(.*)$/.exec(url)
  if (!parts) {
    return url
  }
  const [, scheme = "", host, rest] = parts
  return scheme + host.replace(/\.[a-z]{2,24}$/, "") + rest
}

// a dot or a slash means the reader typed part of a url and meant it literally;
// a bare word did not, and matching it against the whole url turns "com" into
// half the links page — a match nobody can see, since the rows show the title
// and keep the url in the href
const URL_SHAPED = /[./]/

const urlMatcher = (term: string) => {
  const needle = normalizeForSearch(term)
  const literal = URL_SHAPED.test(needle)
  return (url: string | null | undefined): boolean => {
    const value = normalizeForSearch(url ?? "")
    return (literal ? value : urlWithoutTld(value)).includes(needle)
  }
}

const MIN_SEARCH_TERM_LENGTH = 2
export const isSearchTerm = (term: string): boolean =>
  term.trim().length >= MIN_SEARCH_TERM_LENGTH

// each matcher below takes the term as the user typed it, normalizes it once,
// and returns a predicate to run over the rows

// a title is a name, where separators are noise, so it is matched flattened.
// a url is structured — the dots separate labels — so it is never flattened,
// and ".com" keeps matching a literal ".com" rather than the "com" inside
// "commons".
export const linkMatcher = (term: string) => {
  const matches = searchTermMatcher(term)
  const matchesUrl = urlMatcher(term)
  return (link: Link): boolean =>
    matches(link.link_name ?? "") || matchesUrl(link.link)
}

// true when the row matched only through its url. the row shows the title and
// keeps the url in the href, so such a match is invisible to the reader and has
// to be said out loud - the podcast pages do the same for a hit in the
// tracklist or the description.
export const linkUrlOnlyMatch = (term: string) => {
  const matches = searchTermMatcher(term)
  const matchesUrl = urlMatcher(term)
  return (link: Link): boolean =>
    !matches(link.link_name ?? "") && matchesUrl(link.link)
}

export const eventMatcher = (term: string) => {
  const matches = searchTermMatcher(term)
  return (event: Events): boolean =>
    matches(event.event ?? "") ||
    matches(event.location ?? "") ||
    matches(event.city ?? "") ||
    event.lineup.some((artist) => matches(artist.artist ?? ""))
}

export const pressMatcher = (term: string) => {
  const matches = searchTermMatcher(term)
  const matchesUrl = urlMatcher(term)
  return (item: PressReview): boolean =>
    matches(item.journal ?? "") ||
    matches(item.article ?? "") ||
    // a url, treated the same way as the one on the links page
    matchesUrl(item.art_link) ||
    matches(item.author ?? "")
}

// one normalized haystack per episode; tracklist and description stay separate
// so a row can say which hidden field a match came from
type PodcastSearchEntry = {
  number: string
  blob: string
  tracklist: string
  description: string
}

export const buildPodcastSearchEntry = (
  podcast: Podcast
): PodcastSearchEntry => {
  // flattened per track and per field, then joined with spaces the flattened
  // term cannot contain: a search crosses word boundaries inside one track or
  // one field, which is what makes "dj lag" find "DJ_Lag", but it cannot run
  // from one track into the next or from one field into another.
  const tracklist = podcast.tracklist.map(flattenForSearch).join(" ")
  const description = flattenForSearch(stripHtml(podcast.description_html))
  const blob = [
    String(podcast.number),
    flattenForSearch(podcast.recording_artist ?? ""),
    flattenForSearch(podcast.special_title ?? ""),
    flattenForSearch(podcast.member_display_name ?? ""),
    tracklist,
    description,
  ].join(" ")
  return { number: String(podcast.number), blob, tracklist, description }
}

// "#10" asks for an episode number and matches it exactly, finding nothing if
// there is no such episode. every other term, a bare number included, is a
// full-text search over the blob.
const EPISODE_NUMBER = /^#(\d+)$/

export const matchPodcasts = <T>(
  items: T[],
  entryOf: (item: T) => PodcastSearchEntry | undefined,
  term: string
): T[] => {
  const trimmed = term.trim()
  const episode = EPISODE_NUMBER.exec(trimmed)

  if (episode) {
    const wanted = Number(episode[1])
    return items.filter((item) => Number(entryOf(item)?.number) === wanted)
  }

  const needle = flattenForSearch(trimmed)
  if (!needle) {
    // nothing but separators was typed, and the index holds none
    return []
  }
  return items.filter((item) => (entryOf(item)?.blob ?? "").includes(needle))
}

export const filterLocations =
  (locations: Locations) =>
  (term: string): Locations => {
    if (!term) {
      return locations
    }

    const filtered: Locations = { continents: [] }
    const { continents } = locations
    filtered.continents = continents
      .filter(
        (continent) =>
          lcPartialMatch(continent.name, term) ||
          continent.countries.some(
            (country) =>
              lcPartialMatch(country.name, term) ||
              country.cities.some((city) => lcPartialMatch(city.name, term))
          )
      )
      .map((continent) => ({
        code: continent.code,
        name: continent.name,
        countries: continent.countries
          .filter(
            (country) =>
              lcPartialMatch(country.name, term) ||
              country.cities.some((city) => lcPartialMatch(city.name, term))
          )
          .map((country) => ({
            iso2: country.iso2,
            name: country.name,
            cities: country.cities.filter((city) =>
              lcPartialMatch(city.name, term)
            ),
          })),
      }))
    return filtered
  }

export const getContinentName = (
  { continents }: Locations,
  code: string
): string | undefined => continents.find((c) => c.code === code)?.name

export const getCountryName = (
  { continents }: Locations,
  iso2: string
): string | undefined =>
  continents
    .map((c) => c.countries)
    .flat()
    .find((c) => c.iso2 === iso2)?.name

export const getCityName = (
  { continents }: Locations,
  geo_id: string
): string | undefined =>
  continents
    .map((c) => c.countries)
    .flat()
    .map(({ cities }) => cities)
    .flat()
    .find((c) => c.geo_id === geo_id)?.name

function parsePagesize(raw: string | null): PageSize {
  switch (raw) {
    case "all":
      return "all"
    case "50":
      return 50
    case "25":
      return 25
    case "10":
    default:
      return 10
  }
}

export function encodeSearchParameters(
  state: SearchState,
  defaultPageSize: number
): URLSearchParams {
  const params = new URLSearchParams()
  if (state.term) {
    params.set("term", state.term)
  }
  if (state.selectedContinents.length > 0) {
    params.set("continents", state.selectedContinents.join(","))
  }
  if (state.selectedCountries.length > 0) {
    params.set("countries", state.selectedCountries.join(","))
  }
  if (state.selectedCities.length > 0) {
    params.set("cities", state.selectedCities.join(","))
  }
  if (state.selectedWorkFields.length > 0) {
    params.set("workfields", state.selectedWorkFields.join(","))
  }
  if (state.selectedGenreCategories.length > 0) {
    params.set("genre-categories", state.selectedGenreCategories.join(","))
  }
  if (state.selectedGenres.length > 0) {
    params.set("genres", state.selectedGenres.join(","))
  }
  if (state.pageSize && state.pageSize !== defaultPageSize) {
    params.set("pageSize", state.pageSize.toString())
  }
  if (typeof state.page === "number" && state.page > 0) {
    params.set("page", (state.page + 1).toString())
  }
  if (state.order) {
    params.set("order", state.order)
  }
  return params
}

export function parseSearchParameters(params: URLSearchParams): SearchState {
  const pageParam = params.get("page")
  const page = pageParam ? parseInt(pageParam, 10) - 1 : undefined
  const pageSize = parsePagesize(params.get("pageSize"))
  const order = params.get("order") == "bookmarked" ? "bookmarked" : undefined
  return {
    term: params.get("term") || "",
    selectedGenreCategories: params.get("genre-categories")?.split(",") || [],
    selectedGenres: params.get("genres")?.split(",") || [],
    selectedWorkFields: params.get("workfields")?.split(",") || [],
    selectedContinents: params.get("continents")?.split(",") || [],
    selectedCountries: params.get("countries")?.split(",") || [],
    selectedCities: params.get("cities")?.split(",") || [],
    pageSize,
    page,
    order,
  }
}
