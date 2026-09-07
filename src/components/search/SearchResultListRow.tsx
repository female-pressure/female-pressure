import type { Member } from "@/interfaces/models/search"

import classnames from "classnames"
import Link from "next/link"
import BookmarkIcon from "../shared/BookmarkIcon"

import styles from "./search.module.scss"

interface Props {
  slug: Member["slug"]
  member: Member
  isLoggedIn: boolean
}

const SearchResultListRow = ({ slug, member, isLoggedIn }: Props) => (
  <Link
    key={slug}
    href={
      member.member_status === "admin_only" ? `/admin/p/${slug}` : `/p/${slug}`
    }
    className={classnames(
      styles.tableRow,
      isLoggedIn && styles.loggedIn,
      member.member_status === "admin_only" && styles.adminRow,
      member.year_deceased && "deceased"
    )}
  >
    {isLoggedIn && (
      <div
        className={classnames(styles.tableCell, styles.heart, styles.loggedIn)}
      >
        <BookmarkIcon
          slug={member.slug}
          isBookmarked={!!member.bookmarked}
          isDeceased={!!member.year_deceased}
          color={member.member_status === "admin_only" ? "#50e0e5" : undefined}
        />
      </div>
    )}
    <div className={classnames(styles.tableCell, styles.names)}>
      <div className={styles.memberName}>{member.name}</div>
      {member.aliases && member.aliases.length > 0 && (
        <div className={styles.aliases}>
          {member.aliases.map((alias, index) => (
            <div key={index}>{alias}</div>
          ))}
        </div>
      )}
      {member.bands && member.bands.length > 0 && (
        <div className={styles.bands}>
          {member.bands.map((band, index) => (
            <div key={index}>{band}</div>
          ))}
        </div>
      )}
    </div>
    <div className={`${styles.tableCell} ${styles.locations}`}>
      <div>{member.primary_location}</div>
      <div>{member.secondary_location}</div>
      <div>{member.tertiary_location}</div>
    </div>
    <div className={`${styles.tableCell} ${styles.workfields}`}>
      {(member.workfields || []).sort().map((field, index, array) => (
        <span key={field} className={styles.tagWrapper}>
          <span className={styles.fieldCell}>{field}</span>
          {index !== array.length - 1 && <span>, </span>}
        </span>
      ))}
    </div>
    <div className={`${styles.tableCell} ${styles.musicgenres}`}>
      {(member.musicgenres || []).sort().map((genre, index, array) => (
        <span key={genre} className={styles.tagWrapper}>
          <span className={styles.genreCell}>{genre}</span>
          {index !== array.length - 1 && <span>, </span>}
        </span>
      ))}
    </div>
  </Link>
)

export default SearchResultListRow
