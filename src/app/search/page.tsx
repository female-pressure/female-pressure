import MemberSearch from "../components/search/MemberSearch"
import {
  getGenres,
  getLocations,
  getWorkFields,
} from "../../db/models/searchModel"

export const dynamic = "force-dynamic"

const SearchPage = async () => {
  const availableGenres = await getGenres()
  const availableWorkFields = await getWorkFields()
  const availableLocations = await getLocations()
  return (
    <section>
      <h1>member search</h1>
      <MemberSearch
        availableLocations={availableLocations}
        availableGenres={availableGenres}
        availableWorkFields={availableWorkFields}
      />
    </section>
  )
}

export default SearchPage
