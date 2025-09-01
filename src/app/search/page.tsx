import MemberSearch from "../components/search/MemberSearch"
import { getGenres, getWorkFields } from "../../db/models/searchModel"
import { getLocations } from "../../db/models/geoModel"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "member search",
  description:
    "search the female:pressure database of members around the globe.",
})
export const dynamic = "force-dynamic"

const SearchPage = async () => {
  const availableGenres = await getGenres()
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

export default SearchPage
