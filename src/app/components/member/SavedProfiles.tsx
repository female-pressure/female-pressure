import type { Member } from "../../../interfaces/models/search"

import classnames from "classnames"
import Image from "next/image"
import SearchResultListRow from "../search/SearchResultListRow"
import searchStyles from "../search/search.module.scss"
import sortHeart from "../../../../public/symbols/heart.svg"

interface Props {
  profiles: Member[]
}

const SavedProfiles = ({ profiles }: Props) => (
  <div>
    <div
      className={classnames(searchStyles.tableHeader, searchStyles.loggedIn)}
    >
      <div className={searchStyles.tableCell}>
        <Image src={sortHeart} alt="heart" />
      </div>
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
          isLoggedIn={true}
        />
      ))}
    </div>
  </div>
)

export default SavedProfiles
