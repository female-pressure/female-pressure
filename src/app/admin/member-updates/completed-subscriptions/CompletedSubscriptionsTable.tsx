"use client"

import type { MailingListRequest } from "@/interfaces/models/mailingListRequest"
import type { Route } from "next"

import classnames from "classnames"
import Image from "next/image"
import React, { useState } from "react"
import Link from "next/link"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import formStyles from "@/components/form/Form.module.scss"
import copySymbol from "../../../../../public/symbols/copySymbol.svg"
import { formatDate } from "@/lib/timeFormat"
import { useSortedPager } from "@/hooks/useSortedPager"
import { PaginationFooter } from "@/components/admin/PaginationFooter"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import completedStyles from "./CompletedSubscriptionsTable.module.scss"

type SortKey =
  | "request"
  | "member_id"
  | "greeting_name"
  | "display_name"
  | "email_address"
  | "done"

interface Props {
  requests: MailingListRequest[]
}

function getSortValue(request: MailingListRequest, key: SortKey) {
  switch (key) {
    case "request":
      return new Date(request.request).getTime()
    case "member_id":
      return request.member_id
    case "display_name":
      return request.display_name
    case "greeting_name":
      return request.greeting_name
    case "email_address":
      return request.email_address
    case "done":
      return request.done ? new Date(request.done).getTime() : 0
    default:
      return ""
  }
}

const CompletedSubscriptionsTable = ({ requests }: Props) => {
  const [copiedMemberId, setCopiedMemberId] = useState<number | null>(null)

  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems: pagedRequests,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<MailingListRequest, SortKey>(
    requests,
    "done",
    "desc",
    getSortValue
  )

  async function handleCopyEmail(email: string, memberId: number) {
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
              { key: "member_id", label: "member id", sortable: false },
              { key: "display_name", label: "display name", sortable: true },
              { key: "greeting_name", label: "greeting name", sortable: false },
              { key: "email_address", label: "email address", sortable: false },
              { key: "done", label: "done date", sortable: true },
            ] as { key: SortKey; label: string; sortable: boolean }[]
          ).map(({ key, label, sortable }) => (
            <div
              key={key}
              className={classnames(
                styles.tableCell,
                sortable ? styles.headerCellWithSort : undefined
              )}
            >
              <span className={styles.headerLabel}>{label}</span>
              {sortable ? (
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
              key={`${request.member_id}-${request.request}`}
            >
              <div className={styles.tableCell}>
                {formatDate(request.request)}
              </div>
              <div className={styles.tableCell}>{request.member_id}</div>
              <div className={styles.tableCell}>
                <Link
                  href={`/p/${request.profile_slug}` as Route}
                  className="clickLink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {request.display_name}
                </Link>
              </div>
              <div className={styles.tableCell}>{request.greeting_name}</div>
              <div className={styles.tableCell}>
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
              </div>
              <div className={styles.tableCell}>{formatDate(request.done)}</div>
            </div>
          ))}
        </div>
      </div>

      <PaginationFooter
        pages={pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        onShowAll={() => {
          setCurrentPage(0)
          handlePageSizeChange("all")
        }}
      />
    </div>
  )
}

export default CompletedSubscriptionsTable
