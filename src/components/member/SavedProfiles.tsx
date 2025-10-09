import type { Member } from "@/interfaces/models/search"

import classnames from "classnames"
import SearchResultListRow from "../search/SearchResultListRow"
import searchStyles from "../search/search.module.scss"
import styles from "./SavedProfiles.module.scss"

interface Props {
  profiles: Member[]
}

const SavedProfiles = ({ profiles }: Props) => (
  <div>
    {profiles.length > 0 && (
      <div
        className={classnames(
          searchStyles.tableHeader,
          searchStyles.loggedIn,
          styles.tableHeader
        )}
      >
        <div
          className={classnames(
            searchStyles.tableCell,
            styles.heartColumnHeader
          )}
        ></div>
        <div className={searchStyles.tableCell}>name</div>
        <div className={searchStyles.tableCell}>location</div>
        <div className={searchStyles.tableCell}>work fields</div>
        <div className={searchStyles.tableCell}>music genres</div>
      </div>
    )}

    <div className={searchStyles.tableBody}>
      {profiles.map((member) => (
        <SearchResultListRow
          key={member.slug}
          slug={member.slug}
          member={member}
          isLoggedIn={true}
        />
      ))}
    </div>
  </div>
)

export default SavedProfiles
