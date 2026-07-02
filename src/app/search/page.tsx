import type { Metadata } from "next"
import { connection } from "next/server"
import { getGenres, getWorkFields } from "@/db/models/searchModel"
import { getLocations } from "@/db/models/geoModel"
import MemberSearch from "@/components/search/MemberSearch"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "member search",
  description:
    "browse the female:pressure international database of women, transgender and non-binary artists and professionals in electronic music and digital arts.",
})

const SearchPage = async () => {
  await connection()
  const availableGenres = await getGenres({ connected: true })
  const availableLocations = await getLocations()
  const availableWorkFields = await getWorkFields({ connected: true })
  return (
    <>
      <ScrollToTopOnMount />
      <h1>member search</h1>
      <MemberSearch
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default SearchPage
