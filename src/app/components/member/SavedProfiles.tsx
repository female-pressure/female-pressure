import type { Member } from "../../../interfaces/models/search"

import SearchResultListRow from "../search/SearchResultListRow"
import searchStyles from "../search/search.module.scss"

interface Props {
  profiles: Member[]
}

const SavedProfiles = ({ profiles }: Props) => (
  <div>
    <div className={searchStyles.tableHeader}>
      <div className={searchStyles.tableCell}>name</div>
      <div className={searchStyles.tableCell}>location</div>
      <div className={searchStyles.tableCell}>work fields</div>
      <div className={searchStyles.tableCell}>music genres</div>
    </div>
    <div className={searchStyles.tableBody}>
      {profiles.map((member) => (
        <SearchResultListRow
          key={member.slug}
          slug={member.slug}
          member={member}
          isLoggedIn={false}
        />
      ))}
    </div>
  </div>
)

export default SavedProfiles
