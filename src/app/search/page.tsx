import MemberSearch from "../components/search/MemberSearch"
import {
  getGenres,
  getLocations,
  getWorkFields,
} from "../../db/models/searchModel"

export const dynamic = "force-dynamic"

const SearchPage = async () => {
  const availableGenres = await getGenres()
  const availableLocations = await getLocations()
  const availableWorkFields = await getWorkFields()
  return (
    <section>
      <h1>member search</h1>
      <MemberSearch
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
      />
    </section>
  )
}

export default SearchPage
