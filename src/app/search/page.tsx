import { Metadata } from "next"
import MemberSearch from "../components/search/MemberSearch"
import { getGenres, getWorkFields } from "../../db/models/searchModel"
import { getLocations } from "../../db/models/geoModel"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "member search",
}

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
