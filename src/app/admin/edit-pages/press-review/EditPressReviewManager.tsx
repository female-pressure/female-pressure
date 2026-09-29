"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useHighlightRow } from "@/hooks/useHighlightRow"
import { scrollToRef } from "@/lib/scroll"
import { useRowDelete } from "@/hooks/useRowDelete"
import { deleteJson } from "@/lib/http"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import { pressMatcher } from "@/lib/search"
import EditPressReviewForm from "./EditPressReviewForm"
import type PressReview from "@/interfaces/models/pressReview"
import type { Country } from "@/db/models/geoModel"
import styles from "./page.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

type Props = {
  items: PressReview[]
  countries: Country[]
  // set from ?term=, so a deep link can open the page already filtered
  initialSearchTerm?: string
  mediaDomains: MediaDomain[]
}

const PAGE_SIZE = 10

const formatMonth = (date: string) => date.slice(0, 7).replace("-", "/")

const yearOf = (date: string) => Number(date.slice(0, 4))

const pressKey = (item: Pick<PressReview, "date" | "journal" | "article">) =>
  `${item.date} ${item.journal} ${item.article}`

const EditPressReviewManager = ({
  items,
  countries,
  initialSearchTerm = "",
  mediaDomains,
}: Props) => {
  const router = useRouter()
  const { flash, clearFlash, deleteSuccess } = useFlash()
  const [rows, setRows] = useState(items)
  const [itemToEdit, setItemToEdit] = useState<PressReview | null>(null)
  const {
    itemToDelete,
    deletingKey,
    deleteError,
    clearDeleteError,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useRowDelete<PressReview>({
    keyOf: pressKey,
    request: (item) =>
      deleteJson("/api/admin/press-review", {
        date: item.date,
        journal: item.journal,
        article: item.article,
      }),
    onDeleted: (item) => {
      const key = pressKey(item)
      setRows((current) => current.filter((row) => pressKey(row) !== key))
      if (itemToEdit && pressKey(itemToEdit) === key) {
        setItemToEdit(null)
      }
      deleteSuccess("press item deleted")
      router.refresh()
    },
    errorMessage: "failed to delete press item",
  })
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const { highlightKey, setHighlightKey, highlightRowRef } = useHighlightRow()
  const listSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setRows(items)
  }, [items])

  const sortedRows = useMemo(
    () =>
      [...rows].sort((a, b) =>
        a.date < b.date ? 1 : a.date > b.date ? -1 : 0
      ),
    [rows]
  )

  const years = useMemo(
    () =>
      Array.from(new Set(sortedRows.map((row) => yearOf(row.date)))).sort(
        (a, b) => b - a
      ),
    [sortedRows]
  )

  // keep a valid year selected (or "all years") as the data changes
  useEffect(() => {
    if (selectedYear !== null && !years.includes(selectedYear)) {
      setSelectedYear(null)
    }
  }, [years, selectedYear])

  // rows in the selected year (or all years) — the base the search narrows within
  const yearRows = useMemo(
    () =>
      selectedYear === null
        ? sortedRows
        : sortedRows.filter((row) => yearOf(row.date) === selectedYear),
    [sortedRows, selectedYear]
  )

  // then filter by the search term across medium, article, link and author
  const visibleRows = useMemo(() => {
    const term = searchTerm.trim()
    if (term === "") {
      return yearRows
    }
    return yearRows.filter(pressMatcher(term))
  }, [yearRows, searchTerm])

  const pages = Math.ceil(visibleRows.length / PAGE_SIZE)
  const pagedRows = visibleRows.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  // after a save, page to the refreshed item and highlight it so a just-saved
  // item is never lost from view
  useEffect(() => {
    if (!justSavedKey) {
      return
    }
    const index = visibleRows.findIndex((row) => pressKey(row) === justSavedKey)
    if (index === -1) {
      return
    }
    setCurrentPage(Math.floor(index / PAGE_SIZE))
    setHighlightKey(justSavedKey)
    setJustSavedKey(null)
  }, [visibleRows, justSavedKey])

  const handleEdit = (item: PressReview) => {
    clearDeleteError()
    setItemToEdit(item)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const handleYearChange = (year: number | null) => {
    setSelectedYear(year)
    setCurrentPage(0)
  }

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  const handlePagerChange = (page: number) => {
    setCurrentPage(page)
    scrollToRef(listSectionRef)
  }

  return (
    <>
      <div>
        <EditPressReviewForm
          mediaDomains={mediaDomains}
          itemToEdit={itemToEdit}
          countries={countries}
          onCancelEdit={() => setItemToEdit(null)}
          onSaved={(saved) => {
            setItemToEdit(null)
            setSearchTerm("")
            setSelectedYear(Number(saved.date.slice(0, 4)))
            setJustSavedKey(`${saved.date} ${saved.journal} ${saved.article}`)
          }}
        />
      </div>

      <section ref={listSectionRef} className={styles.pressSection}>
        <Flash flash={flash} onClear={clearFlash} />
        <h2>press items</h2>

        {years.length > 1 && (
          <div className={styles.yearTabs}>
            <button
              type="button"
              className={`${styles.yearTab} ${
                selectedYear === null ? styles.yearTabActive : ""
              }`}
              onClick={() => handleYearChange(null)}
            >
              all years
            </button>
            {years.map((year) => (
              <button
                key={year}
                type="button"
                className={`${styles.yearTab} ${
                  selectedYear === year ? styles.yearTabActive : ""
                }`}
                onClick={() => handleYearChange(year)}
              >
                {year}
              </button>
            ))}
          </div>
        )}

        <div className={styles.searchRow}>
          <div className={styles.searchControl}>
            <SearchInput
              type="full-width"
              placeholder="search by medium, article, link or author…"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          {searchTerm.trim() !== "" && (
            <div className={styles.searchCount}>
              showing {visibleRows.length} of {yearRows.length}
            </div>
          )}
        </div>

        <div className={styles.pressTable}>
          {pagedRows.length === 0 ? (
            <div className={styles.emptyRow}>
              {searchTerm.trim() !== "" || selectedYear !== null
                ? "no matching press items…"
                : "no press items yet…"}
            </div>
          ) : (
            pagedRows.map((item) => {
              const key = pressKey(item)
              const isEditing = !!itemToEdit && pressKey(itemToEdit) === key
              const isHighlight = highlightKey === key
              return (
                <div
                  key={key}
                  ref={isHighlight ? highlightRowRef : undefined}
                  className={`${styles.pressRow} ${
                    isEditing ? styles.pressRowEditing : ""
                  } ${isHighlight ? styles.pressRowHighlight : ""}`}
                >
                  <div className={styles.pressInfo}>
                    <div className={styles.pressHeadline}>
                      <span className={styles.pressDate}>
                        {formatMonth(item.date)}
                      </span>{" "}
                      <span className={styles.pressMedium}>
                        {item.journal}
                        {item.iso2 ? ` [${item.iso2}]` : ""}
                      </span>
                    </div>
                    <div className={styles.pressArticle}>
                      {item.art_link ? (
                        <a
                          className="clickLink"
                          href={item.art_link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.article}
                        </a>
                      ) : (
                        item.article
                      )}
                    </div>
                    {item.author && (
                      <div className={styles.pressAuthor}>by {item.author}</div>
                    )}
                  </div>
                  <span className={styles.pressActions}>
                    <button type="button" onClick={() => handleEdit(item)}>
                      edit
                    </button>
                    <button type="button" onClick={() => requestDelete(item)}>
                      delete
                    </button>
                  </span>
                </div>
              )
            })
          )}
        </div>

        {pages > 1 && (
          <Pager
            pages={pages}
            currentPage={currentPage}
            setCurrentPage={handlePagerChange}
            scrollToTopOnChange={false}
          />
        )}

        {deleteError && <p className={styles.deleteError}>{deleteError}</p>}
      </section>

      {itemToDelete && (
        <ConfirmModal
          heading="delete press item?"
          confirmLabel={deletingKey ? "deleting…" : "delete press item"}
          error={deleteError}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        >
          this will permanently remove “{itemToDelete.article}” (
          {itemToDelete.journal}, {formatMonth(itemToDelete.date)})
        </ConfirmModal>
      )}
    </>
  )
}

export default EditPressReviewManager
