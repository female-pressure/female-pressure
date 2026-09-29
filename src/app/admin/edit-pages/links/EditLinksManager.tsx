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
import EditLinkForm, { type Category } from "./EditLinkForm"
import type { AdminLink } from "@/db/models/linksModel"
import styles from "./page.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

type Props = {
  links: AdminLink[]
  categories: Category[]
  // set from ?term=, so a deep link can open the page already filtered
  initialSearchTerm?: string
  mediaDomains: MediaDomain[]
}

const PAGE_SIZE = 10

const linkKey = (item: Pick<AdminLink, "category" | "link_name">) =>
  `${item.category}\u0000${item.link_name}`

const EditLinksManager = ({
  links,
  categories,
  initialSearchTerm = "",
  mediaDomains,
}: Props) => {
  const router = useRouter()
  const { flash, clearFlash, showSuccess } = useFlash()
  const [rows, setRows] = useState(links)
  const [linkToEdit, setLinkToEdit] = useState<AdminLink | null>(null)
  const {
    itemToDelete,
    deletingKey,
    deleteError,
    clearDeleteError,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useRowDelete<AdminLink>({
    keyOf: linkKey,
    request: (item) =>
      deleteJson("/api/admin/links", {
        category: item.category,
        link_name: item.link_name,
      }),
    onDeleted: (item) => {
      const key = linkKey(item)
      setRows((current) => current.filter((row) => linkKey(row) !== key))
      if (linkToEdit && linkKey(linkToEdit) === key) {
        setLinkToEdit(null)
      }
      showSuccess("link deleted")
      router.refresh()
    },
    errorMessage: "failed to delete link",
  })
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const { highlightKey, setHighlightKey, highlightRowRef } = useHighlightRow()
  const listSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setRows(links)
  }, [links])

  // keep a valid category selected (or "all") as the data changes
  useEffect(() => {
    if (
      selectedCategory !== null &&
      !categories.some((category) => category.category === selectedCategory)
    ) {
      setSelectedCategory(null)
    }
  }, [categories, selectedCategory])

  // rows in the selected category (or all) — the base the search narrows within
  const categoryRows = useMemo(
    () =>
      selectedCategory === null
        ? rows
        : rows.filter((row) => row.category === selectedCategory),
    [rows, selectedCategory]
  )

  // then filter by the search term across link title and url
  const visibleRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (term === "") {
      return categoryRows
    }
    return categoryRows.filter(
      (row) =>
        row.link_name.toLowerCase().includes(term) ||
        row.link.toLowerCase().includes(term)
    )
  }, [categoryRows, searchTerm])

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

  // after a save, page to the refreshed link and highlight it
  useEffect(() => {
    if (!justSavedKey) {
      return
    }
    const index = visibleRows.findIndex((row) => linkKey(row) === justSavedKey)
    if (index === -1) {
      return
    }
    setCurrentPage(Math.floor(index / PAGE_SIZE))
    setHighlightKey(justSavedKey)
    setJustSavedKey(null)
  }, [visibleRows, justSavedKey])

  const handleEdit = (item: AdminLink) => {
    clearDeleteError()
    setLinkToEdit(item)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category)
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
        <EditLinkForm
          mediaDomains={mediaDomains}
          linkToEdit={linkToEdit}
          categories={categories}
          onCancelEdit={() => setLinkToEdit(null)}
          onSaved={(saved) => {
            setLinkToEdit(null)
            setSelectedCategory(saved.category)
            setSearchTerm("")
            setCurrentPage(0)
            setJustSavedKey(`${saved.category}\u0000${saved.link_name}`)
          }}
        />
      </div>

      <section ref={listSectionRef} className={styles.linksSection}>
        <Flash flash={flash} onClear={clearFlash} />
        <h2>links</h2>

        <div className={styles.categoryChips}>
          <button
            type="button"
            className={`${styles.categoryChip} ${
              selectedCategory === null ? styles.categoryChipActive : ""
            }`}
            onClick={() => handleCategoryChange(null)}
          >
            all
          </button>
          {categories.map((category) => (
            <button
              key={category.category}
              type="button"
              className={`${styles.categoryChip} ${
                selectedCategory === category.category
                  ? styles.categoryChipActive
                  : ""
              }`}
              onClick={() => handleCategoryChange(category.category)}
            >
              {category.cat_title}
            </button>
          ))}
        </div>

        <div className={styles.searchRow}>
          <div className={styles.searchControl}>
            <SearchInput
              type="full-width"
              placeholder="search links by title or url…"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          {searchTerm.trim() !== "" && (
            <div className={styles.searchCount}>
              showing {visibleRows.length} of {categoryRows.length}
            </div>
          )}
        </div>

        <div className={styles.linksTable}>
          {pagedRows.length === 0 ? (
            <div className={styles.emptyRow}>
              {searchTerm.trim() !== "" || selectedCategory !== null
                ? "no matching links…"
                : "no links yet…"}
            </div>
          ) : (
            pagedRows.map((item) => {
              const key = linkKey(item)
              const isEditing = !!linkToEdit && linkKey(linkToEdit) === key
              const isHighlight = highlightKey === key
              return (
                <div
                  key={key}
                  ref={isHighlight ? highlightRowRef : undefined}
                  className={`${styles.linkRow} ${
                    isEditing ? styles.linkRowEditing : ""
                  } ${isHighlight ? styles.linkRowHighlight : ""}`}
                >
                  <div className={styles.linkInfo}>
                    <div className={styles.linkHeadline}>
                      <a
                        className="clickLink"
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.link_name}
                      </a>
                      <span className={styles.linkLanguage}>
                        [{item.language}]
                      </span>
                    </div>
                    <div className={styles.linkUrl}>{item.link}</div>
                    {selectedCategory === null && (
                      <div className={styles.linkCategory}>
                        {item.cat_title}
                      </div>
                    )}
                  </div>
                  <span className={styles.linkActions}>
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
          heading="delete link?"
          confirmLabel={deletingKey ? "deleting…" : "delete link"}
          error={deleteError}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        >
          this will permanently remove “{itemToDelete.link_name}” from{" "}
          {itemToDelete.cat_title}
        </ConfirmModal>
      )}
    </>
  )
}

export default EditLinksManager
