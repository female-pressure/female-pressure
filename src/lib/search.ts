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
const containsNeedle = (
  value: string | null | undefined,
  needle: string
): boolean => normalizeForSearch(value ?? "").includes(needle)

// each matcher below takes the term as the user typed it, normalizes it once,
// and returns a predicate to run over the rows

export const linkMatcher = (term: string) => {
  const needle = normalizeForSearch(term)
  return (link: Link): boolean =>
    containsNeedle(link.link_name, needle) || containsNeedle(link.link, needle)
}

export const eventMatcher = (term: string) => {
  const needle = normalizeForSearch(term)
  return (event: Events): boolean =>
    containsNeedle(event.event, needle) ||
    containsNeedle(event.location, needle) ||
    containsNeedle(event.city, needle) ||
    event.lineup.some((artist) => containsNeedle(artist.artist, needle))
}

export const pressMatcher = (term: string) => {
  const needle = normalizeForSearch(term)
  return (item: PressReview): boolean =>
    containsNeedle(item.journal, needle) ||
    containsNeedle(item.article, needle) ||
    containsNeedle(item.art_link, needle) ||
    containsNeedle(item.author, needle)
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
  const tracklist = normalizeForSearch(podcast.tracklist.join(" "))
  const description = normalizeForSearch(stripHtml(podcast.description_html))
  const blob = [
    String(podcast.number),
    normalizeForSearch(podcast.recording_artist ?? ""),
    normalizeForSearch(podcast.special_title ?? ""),
    normalizeForSearch(podcast.member_display_name ?? ""),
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

  const needle = normalizeForSearch(trimmed)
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
  const order = params.get("order") == "followed" ? "followed" : undefined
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
