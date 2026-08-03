"use client"

import React from "react"
import type { PageSize } from "@/interfaces/models/search"
import Pager from "@/components/search/Pager"
import styles from "@/app/admin/join-requests/pending-join-requests/JoinRequestsTable.module.scss"

interface Props {
  pages: number
  currentPage: number
  setCurrentPage: (page: number) => void
  pageSize: PageSize
  onShowAll: () => void
  scrollToTopOnChange?: boolean
}

export function PaginationFooter({
  pages,
  currentPage,
  setCurrentPage,
  pageSize,
  onShowAll,
  scrollToTopOnChange = true,
}: Props) {
  if (pages <= 1) {
    return null
  }

  return (
    <div className={styles.pagination}>
      <Pager
        pages={pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        scrollToTopOnChange={scrollToTopOnChange}
      />
      {pageSize !== "all" && (
        <div className={styles.showAllPagesBtn} onClick={onShowAll}>
          show all
        </div>
      )}
    </div>
  )
}
