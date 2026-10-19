"use client"

import { useState } from "react"
import type PressReview from "@/interfaces/models/pressReview"
import SearchInput from "@/components/search/SearchInput"
import { isSearchTerm, pressMatcher } from "@/lib/search"
import styles from "./pressReview.module.scss"

type Props = {
  items: PressReview[]
}

// the date is a yyyy-mm-dd string; 2026-09-01 shows as 2026/09
const formatDate = (date: string) => date.slice(0, 7).replace("-", "/")

const yearOf = (date: string) => Number(date.slice(0, 4))

export default function PressReviewClient({ items }: Props) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const years = Array.from(
    new Set(items.map((item) => yearOf(item.date)))
  ).sort((a, b) => b - a)

  const trimmedSearch = searchTerm.trim()
  const isSearching = isSearchTerm(trimmedSearch)

  // a search spans every year — the year tabs hide while it is active and come
  // back with the selection intact
  const filteredItems = isSearching
    ? items.filter(pressMatcher(trimmedSearch))
    : selectedYear
      ? items.filter((item) => yearOf(item.date) === selectedYear)
      : items

  const groupedByYear: Record<number, PressReview[]> = {}
  for (const item of filteredItems) {
    const year = yearOf(item.date)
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
      <div className={styles.searchRow}>
        <div className={styles.searchBox}>
          <SearchInput
            placeholder="search by medium, article, link or author…"
            value={searchTerm}
            onChange={setSearchTerm}
            type="full-width"
          />
        </div>
        {isSearching && (
          <div className={styles.searchCount}>
            showing {filteredItems.length} of {items.length}
          </div>
        )}
      </div>

      {!isSearching && (
        <div
          className={styles.pressFilter}
          role="group"
          aria-label="filter by year"
        >
          <button
            onClick={() => setSelectedYear(null)}
            className={!selectedYear ? styles.active : ""}
            aria-pressed={!selectedYear}
          >
            all years
          </button>
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={selectedYear === year ? styles.active : ""}
              aria-pressed={selectedYear === year}
            >
              {year}
            </button>
          ))}
        </div>
      )}

      {sortedYears.length === 0 && (
        <p className={styles.searchEmpty}>no matching press review items…</p>
      )}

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
