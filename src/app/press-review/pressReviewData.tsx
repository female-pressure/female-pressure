import Link from "next/link"
import type { Route } from "next"
import { pressReviewItems } from "@/db/models/pressReviewModel"
import styles from "./pressReview.module.scss"
const PressReviewData = async () => {
  const items = await pressReviewItems()
  if (items.length === 0) {
    return <div>No press review items found.</div>
  }

  return (
    <div className={styles.revieList}>
      {items.map((item) => (
        <p
          key={item.date + item.journal + item.article}
          className={styles.reviewItem}
        >
          <span className={styles.reviewJournal}>
            {item.journal} [{item.iso2}]&nbsp;
          </span>
          {item.art_link && (
            <Link
              className={"clickLink " + styles.reviewArticle}
              href={item.art_link as Route}
              target="_blank"
            >
              {item.article}
            </Link>
          )}
          {!item.art_link && (
            <span className={styles.reviewArticle}>{item.article}</span>
          )}

          <span className={styles.reviewSubline}>
            <span className={styles.reviewDate}>
              {item.date.getMonth() + 1}/{item.date.getFullYear()}
            </span>
            {item.author && (
              <span className={styles.reviewAuthor}> - by {item.author}</span>
            )}
          </span>
        </p>
      ))}
    </div>
  )
}
export { PressReviewData }
