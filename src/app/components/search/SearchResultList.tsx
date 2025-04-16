import type { Member } from "@/interfaces/models/search"

import SearchResultListRow from "./SearchResultListRow"

import styles from "./search.module.scss"

interface Props {
  results: Map<string, Member>
}

const SearchResultList = ({ results }: Props) => {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeader}>
        <div className={styles.tableCell}>name</div>
        <div className={styles.tableCell}>location</div>
        <div className={styles.tableCell}>work fields</div>
        <div className={styles.tableCell}>music genres</div>
      </div>
      <div className={styles.tableBody}>
        {Array.from(results.entries()).map(([slug, member]) => (
          <SearchResultListRow key={slug} slug={slug} member={member} />
        ))}
      </div>
    </div>
  )
}

export default SearchResultList
