import { Metadata } from "next"
import MemberSearch from "../components/search/MemberSearch"
import {
  getGenres,
  getLocations,
  getWorkFields,
} from "../../db/models/searchModel"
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
