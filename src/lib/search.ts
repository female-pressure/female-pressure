import type {
  Locations,
  PageSize,
  SearchState,
} from "../interfaces/models/search"

const lcPartialMatch = (a: string, b: string): boolean =>
  a.toLowerCase().includes(b.toLowerCase())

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
    case "50":
      return 50
    case "25":
      return 25
    case "10":
    default:
      return 10
  }
}

export function parseSearchParameters(params: URLSearchParams): SearchState {
  const pageParam = params.get("page")
  const page = pageParam ? parseInt(pageParam, 10) : undefined
  const pageSize = parsePagesize(params.get("pagesize"))
  return {
    term: params.get("term") || "",
    genreCategories: params.get("genre-categories")?.split(",") || [],
    genres: params.get("genres")?.split(",") || [],
    workfields: params.get("workfields")?.split(",") || [],
    continents: params.get("continents")?.split(",") || [],
    countries: params.get("countries")?.split(",") || [],
    cities: params.get("cities")?.split(",") || [],
    pageSize,
    page,
  }
}
