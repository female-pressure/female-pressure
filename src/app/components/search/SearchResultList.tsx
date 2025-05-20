import type { Member, SortOrder } from "@/interfaces/models/search"

import classnames from "classnames"
import Image from "next/image"
import SearchResultListRow from "./SearchResultListRow"

import styles from "./search.module.scss"
import arrowsUpDown from "../../../../public/symbols/arrow-up-down.svg"

interface Props {
  isLoggedIn: boolean
  results: Map<string, Member>
  sortOrder: SortOrder | undefined
  toggleSortOrder: () => void
}

const SearchResultList = (props: Props) => {
  const { isLoggedIn, results, sortOrder, toggleSortOrder } = props
  return (
    <div className={styles.tableContainer}>
      <div
        className={classnames(
          styles.tableHeader,
          isLoggedIn && styles.loggedIn
        )}
      >
        {isLoggedIn && (
          <div
            className={classnames(
              styles.tableCell,
              styles.heart,
              styles.loggedIn,
              sortOrder == "followed" && styles.sortFollowed
            )}
            onClick={toggleSortOrder}
          >
            <Image src={arrowsUpDown} alt="⇅" />
          </div>
        )}
        <div className={styles.tableCell}>name</div>
        <div className={styles.tableCell}>location</div>
        <div className={styles.tableCell}>work fields</div>
        <div className={styles.tableCell}>music genres</div>
      </div>
      <div className={styles.tableBody}>
        {Array.from(results.entries()).map(([slug, member]) => (
          <SearchResultListRow
            key={slug}
            slug={slug}
            member={member}
            isLoggedIn={isLoggedIn}
          />
        ))}
      </div>
    </div>
  )
}

export default SearchResultList
