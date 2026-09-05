"use client"

import { useState } from "react"
import type PressReview from "@/interfaces/models/pressReview"
import styles from "./pressReview.module.scss"

type Props = {
  items: PressReview[]
}

const formatDate = (date: Date) =>
  `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}`

export default function PressReviewClient({ items }: Props) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null)

  // Get available years from items
  const years = Array.from(
    new Set(items.map((item) => item.date.getFullYear()))
  ).sort((a, b) => b - a)

  const filteredItems = selectedYear
    ? items.filter((item) => item.date.getFullYear() === selectedYear)
    : items

  // Group items by year
  const groupedByYear: Record<number, PressReview[]> = {}
  for (const item of filteredItems) {
    const year = item.date.getFullYear()
    if (!groupedByYear[year]) {
      groupedByYear[year] = []
    }
    groupedByYear[year].push(item)
  }

  const sortedYears = Object.keys(groupedByYear)
    .map(Number)
    .sort((a, b) => b - a)

  return (
    <>
      <div className={styles.pressFilter}>
        {/*<span>filter by year:</span>*/}
        <button
          onClick={() => setSelectedYear(null)}
          className={!selectedYear ? styles.active : ""}
        >
          all years
        </button>
        {years.map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={selectedYear === year ? styles.active : ""}
          >
            {year}
          </button>
        ))}
      </div>

      <div className={styles.pressList}>
        {sortedYears.map((year) => (
          <div key={year} className={styles.pressYearGroup}>
            <h2 className={styles.pressYear}>{year}</h2>
            {groupedByYear[year].map((item) => {
              const content = (
                <>
                  <div>
                    <span className={styles.pressDate}>
                      {formatDate(item.date)}&nbsp;
                    </span>
                    <span className={styles.pressMedium}>
                      {item.journal}
                      {item.iso2 ? ` [${item.iso2}]` : ""}
                      &nbsp;
                    </span>
                  </div>
                  <div className={styles.pressSubline}>
                    <span className={styles.pressArticle}>{item.article}</span>
                  </div>
                  <div className={styles.pressSubline}>
                    {item.author && (
                      <span className={styles.pressAuthor}>
                        by {item.author}
                      </span>
                    )}
                  </div>
                </>
              )

              return item.art_link ? (
                <a
                  key={item.date + item.journal + item.article}
                  href={item.art_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.art_link}
                  className={styles.pressItem}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.date + item.journal + item.article}
                  className={styles.pressItem}
                >
                  {content}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </>
  )
}
