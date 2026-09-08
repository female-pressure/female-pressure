import type { Metadata } from "next"
import type { UnavailableFilter } from "@/interfaces/models/search"

import { connection } from "next/server"
import { getGenres, getWorkFields } from "@/db/models/searchModel"
import { getLocations } from "@/db/models/geoModel"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"
import MemberSearch from "@/components/search/MemberSearch"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "member search",
  description:
    "browse the female:pressure international database of women, transgender and non-binary artists and professionals in electronic music and digital arts.",
})

/*
 * A filter that cannot be loaded must not take the page with it. The name
 * search is what the page is for and it works without any of the three, so each
 * one falls back to empty and reports itself by name, carrying the reference
 * that was logged beside the raw error.
 */
const loadFilter = async <T,>(
  title: string,
  load: () => Promise<T>,
  fallback: T
): Promise<[T, UnavailableFilter | null]> => {
  try {
    return [await load(), null]
  } catch (error) {
    const { reference } = databaseErrorResult(error)
    return [fallback, { title, reference }]
  }
}

const SearchPage = async () => {
  await connection()
  const [availableLocations, locationFailure] = await loadFilter(
    "location",
    getLocations,
    { continents: [] }
  )
  const [availableWorkFields, workFieldFailure] = await loadFilter(
    "work field",
    () => getWorkFields({ connected: true }),
    {}
  )
  const [availableGenres, genreFailure] = await loadFilter(
    "music genre",
    () => getGenres({ connected: true }),
    {}
  )
  const unavailableFilters = [
    locationFailure,
    workFieldFailure,
    genreFailure,
  ].filter((failure) => failure !== null)
  return (
    <>
      <ScrollToTopOnMount />
      <h1>member search</h1>
      <MemberSearch
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
        unavailableFilters={unavailableFilters}
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default SearchPage
