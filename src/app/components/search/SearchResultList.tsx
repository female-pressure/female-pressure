import type { Member } from "@/interfaces/models/search"

import Link from "next/link"

import styles from "./search.module.scss"

interface Props {
  results: Map<string, Member>
}

const SearchResultList = ({ results }: Props) => {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeader}>
        <div className={styles.tableRow}>
          <div className={styles.tableCell}>name</div>
          <div className={styles.tableCell}>location</div>
          <div className={styles.tableCell}>work field</div>
          <div className={styles.tableCell}>genre</div>
        </div>
      </div>
      <div className={styles.tableBody}>
        {Array.from(results.entries()).map(([slug, member]) => (
          <div
            key={slug}
            className={`${styles.tableRow} ${member.year_deceased ? styles.deceased : ""}`}
          >
            <div className={`${styles.tableCell} ${styles.names}`}>
              {" "}
              <div>
                <Link
                  className={`${styles.memberName} ${member.year_deceased ? styles.deceased : ""}`}
                  href={`/p/${member.slug}`}
                >
                  {member.name}
                </Link>
              </div>
              {member.aliases && (
                <div className={styles.aliases}>
                  {member.aliases.map((alias, index) => (
                    <div key={index} className={styles.aliasTiem}>
                      {alias}
                    </div>
                  ))}
                </div>
              )}
              {member.bands && (
                <div className={styles.bands}>
                  {member.bands.map((band, index) => (
                    <div key={index} className={styles.bandItem}>
                      {band}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className={styles.tableCell}>
              <div>{member.primary_location}</div>
              <div>{member.secondary_location}</div>
            </div>
            <div className={styles.tableCell}>
              {(member.workfields || []).sort().map((field, index, array) => (
                <span key={field} className={styles.tagWrapper}>
                  <span className={styles.fieldCell}>{field}</span>
                  {index !== array.length - 1 && <span>, </span>}
                </span>
              ))}
            </div>
            <div className={styles.tableCell}>
              {(member.musicgenres || []).sort().map((genre, index, array) => (
                <span key={genre} className={styles.tagWrapper}>
                  <span className={styles.genreCell}>{genre}</span>
                  {index !== array.length - 1 && <span>, </span>}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SearchResultList
