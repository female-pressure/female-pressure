import type {
  Continent,
  PageSize,
  SearchState,
} from "@/interfaces/models/search"

type Locations = {
  continents: Continent[]
}

export const normalizeForSearch = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()

const lcPartialMatch = (a: string, b: string): boolean =>
  normalizeForSearch(a).includes(normalizeForSearch(b))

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
