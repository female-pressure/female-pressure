"use client"

import type { PageSize } from "@/interfaces/models/search"
import type { MailingListRequest } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import Image from "next/image"
import React, { useMemo, useState } from "react"
import Pager from "@/components/search/Pager"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import formStyles from "@/components/form/Form.module.scss"
import copySymbol from "../../../../../public/symbols/copySymbol.svg"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import completedStyles from "./CompletedSubscriptionsTable.module.scss"

type SortKey =
  | "request"
  | "member_id"
  | "greeting_name"
  | "display_name"
  | "email_address"
  | "done"
type SortDirection = "asc" | "desc"

interface Props {
  requests: MailingListRequest[]
}

const DEFAULT_PAGE_SIZE: PageSize = 10

const formatDate = (date: Date | null) => {
  if (!date) {
    return "-"
  }
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${year} - ${month} - ${day}`
}

function getSortValue(request: MailingListRequest, key: SortKey) {
  switch (key) {
    case "request":
      return new Date(request.request).getTime()
    case "member_id":
      return request.member_id
    case "greeting_name":
      return request.greeting_name
    case "display_name":
      return request.display_name ?? ""
    case "email_address":
      return request.email_address ?? ""
    case "done":
      return request.done ? new Date(request.done).getTime() : 0
    default:
      return ""
  }
}

const CompletedSubscriptionsTable = ({ requests }: Props) => {
  const [sortKey, setSortKey] = useState<SortKey>("done")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [copiedMemberId, setCopiedMemberId] = useState<number | null>(null)

  const sortedRequests = useMemo(
    () =>
      [...requests].sort((a, b) => {
        const aValue = getSortValue(a, sortKey)
        const bValue = getSortValue(b, sortKey)

        if (aValue < bValue) {
          return sortDirection === "asc" ? -1 : 1
        }
        if (aValue > bValue) {
          return sortDirection === "asc" ? 1 : -1
        }
        return 0
      }),
    [requests, sortDirection, sortKey]
  )

  const pages = useMemo(
    () =>
      pageSize === "all" ? 0 : Math.ceil(sortedRequests.length / pageSize),
    [pageSize, sortedRequests.length]
  )

  const pagedRequests = useMemo(() => {
    if (pageSize === "all") {
      return sortedRequests
    }
    const start = currentPage * pageSize
    return sortedRequests.slice(start, start + pageSize)
  }, [currentPage, pageSize, sortedRequests])

  const toggleSort = (nextKey: SortKey) => {
    if (nextKey === sortKey) {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(nextKey)
    setSortDirection("asc")
  }

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  async function handleCopyEmail(email: string | null, memberId: number) {
    if (!email) {
      return
    }
    await navigator.clipboard.writeText(email)
    setCopiedMemberId(memberId)
    setTimeout(() => setCopiedMemberId(null), 250)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.pageSizeControlRow}>
        <span className={styles.pageSizeControlLabel}>show</span>
        <PageSizeSelector
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
        />
      </div>

      <div className={styles.tableContainer}>
        <div
          className={classnames(
            styles.tableHeader,
            completedStyles.tableHeader
          )}
        >
          {(
            [
              { key: "request", label: "date requested", sortable: true },
              { key: "member_id", label: "member id", sortable: true },
              { key: "greeting_name", label: "greeting name", sortable: true },
              { key: "display_name", label: "display name", sortable: true },
              { key: "email_address", label: "email address", sortable: true },
              { key: "done", label: "done date", sortable: false },
            ] as { key: SortKey; label: string; sortable: boolean }[]
          ).map(({ key, label }) => (
            <div
              key={key}
              className={`${styles.tableCell} ${styles.headerCellWithSort}`}
            >
              <span className={styles.headerLabel}>{label}</span>
              {key !== "done" ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleSort(key)
                  }}
                  className={styles.sortIconButton}
                  aria-label={`sort by ${label}`}
                >
                  <AdminSortIcon
                    active={sortKey === key}
                    direction={sortDirection}
                  />
                </button>
              ) : null}
            </div>
          ))}
        </div>

        <div className={styles.tableBody}>
          {pagedRequests.length === 0 && (
            <div className={styles.emptyState}>no completed subscriptions</div>
          )}
          {pagedRequests.map((request) => (
            <div
              className={classnames(styles.tableRow, completedStyles.tableRow)}
              key={request.member_id}
            >
              <div className={styles.tableCell}>
                {formatDate(request.request)}
              </div>
              <div className={styles.tableCell}>{request.member_id}</div>
              <div className={styles.tableCell}>{request.greeting_name}</div>
              <div className={styles.tableCell}>
                {request.display_name ?? "-"}
              </div>
              <div className={styles.tableCell}>
                {request.email_address ? (
                  <span className={completedStyles.emailCellContent}>
                    <button
                      type="button"
                      className={completedStyles.copyEmailButton}
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        void handleCopyEmail(
                          request.email_address,
                          request.member_id
                        )
                      }}
                      aria-label="copy email address"
                    >
                      <Image
                        src={copySymbol}
                        alt="copy email"
                        width={16}
                        height={16}
                        className={classnames(formStyles.copyIcon, {
                          [formStyles.iconCopied]:
                            copiedMemberId === request.member_id,
                        })}
                      />
                    </button>
                    <span className={completedStyles.emailText}>
                      {request.email_address}
                    </span>
                  </span>
                ) : (
                  "-"
                )}
              </div>
              <div className={styles.tableCell}>{formatDate(request.done)}</div>
            </div>
          ))}
        </div>
      </div>

      {pages > 1 && (
        <div className={styles.pagination}>
          <Pager
            pages={pages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
          {pageSize !== "all" && (
            <div
              className={styles.showAllPagesBtn}
              onClick={() => {
                setPageSize("all")
                setCurrentPage(0)
              }}
            >
              show all
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CompletedSubscriptionsTable
