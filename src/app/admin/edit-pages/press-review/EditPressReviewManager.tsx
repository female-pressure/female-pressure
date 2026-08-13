"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import EditPressReviewForm, {
  type Country,
  type PressItem,
} from "./EditPressReviewForm"
import styles from "./page.module.scss"

type Props = {
  items: PressItem[]
  countries: Country[]
}

const PAGE_SIZE = 10

const pad = (value: number) => String(value).padStart(2, "0")

const toDateStr = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const formatMonth = (date: Date) =>
  `${date.getFullYear()}/${pad(date.getMonth() + 1)}`

const pressKey = (item: Pick<PressItem, "date" | "journal" | "article">) =>
  `${toDateStr(item.date)} ${item.journal} ${item.article}`

const pressMatchesTerm = (item: PressItem, term: string) =>
  item.journal.toLowerCase().includes(term) ||
  item.article.toLowerCase().includes(term) ||
  (item.art_link ?? "").toLowerCase().includes(term) ||
  (item.author ?? "").toLowerCase().includes(term)

const EditPressReviewManager = ({ items, countries }: Props) => {
  const router = useRouter()
  const { flash, clearFlash, showSuccess } = useFlash()
  const [rows, setRows] = useState(items)
  const [itemToEdit, setItemToEdit] = useState<PressItem | null>(null)
  const [itemToDelete, setItemToDelete] = useState<PressItem | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const [highlightKey, setHighlightKey] = useState<string | null>(null)
  const highlightRowRef = useRef<HTMLDivElement>(null)
  const listSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setRows(items)
  }, [items])

  const sortedRows = useMemo(
    () => [...rows].sort((a, b) => b.date.getTime() - a.date.getTime()),
    [rows]
  )

  const years = useMemo(
    () =>
      Array.from(new Set(sortedRows.map((row) => row.date.getFullYear()))).sort(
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
        : sortedRows.filter((row) => row.date.getFullYear() === selectedYear),
    [sortedRows, selectedYear]
  )

  // then filter by the search term across medium, article, link and author
  const visibleRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (term === "") {
      return yearRows
    }
    return yearRows.filter((row) => pressMatchesTerm(row, term))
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

  useEffect(() => {
    if (!highlightKey) {
      return
    }
    const frame = requestAnimationFrame(() => {
      highlightRowRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    })
    const timer = setTimeout(() => setHighlightKey(null), 3000)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [highlightKey])

  const handleEdit = (item: PressItem) => {
    setDeleteError(null)
    setItemToEdit(item)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const requestDelete = (item: PressItem) => {
    setDeleteError(null)
    setItemToDelete(item)
  }

  const confirmDelete = async () => {
    if (!itemToDelete) {
      return
    }
    const key = pressKey(itemToDelete)
    setDeletingKey(key)
    setDeleteError(null)

    try {
      const response = await fetch("/api/admin/press-review", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: toDateStr(itemToDelete.date),
          journal: itemToDelete.journal,
          article: itemToDelete.article,
        }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setDeleteError(data.error ?? "failed to delete press item")
        return
      }

      setRows((current) => current.filter((row) => pressKey(row) !== key))
      if (itemToEdit && pressKey(itemToEdit) === key) {
        setItemToEdit(null)
      }
      setItemToDelete(null)
      showSuccess("press item deleted")
      router.refresh()
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "failed to delete press item"
      )
    } finally {
      setDeletingKey(null)
    }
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
    requestAnimationFrame(() => {
      listSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    })
  }

  return (
    <>
      <div>
        <EditPressReviewForm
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
          onCancel={() => {
            setItemToDelete(null)
            setDeleteError(null)
          }}
        >
          this will permanently remove “{itemToDelete.article}” (
          {itemToDelete.journal}, {formatMonth(itemToDelete.date)}).
        </ConfirmModal>
      )}
    </>
  )
}

export default EditPressReviewManager
