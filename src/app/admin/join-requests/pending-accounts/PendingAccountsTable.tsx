"use client"

import type { PendingAccount } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import React, { useEffect } from "react"
import Image from "next/image"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import { formatDate } from "@/lib/formatDate"
import { useSortedPager } from "@/hooks/useSortedPager"

import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import pendingAccountStyles from "./PendingAccountsTable.module.scss"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey =
  | "created"
  | "full_name"
  | "artist_name"
  | "approved"
  | "approved_by"

interface Props {
  accounts: PendingAccount[]
}

function getFullName(account: PendingAccount) {
  return (
    [account.first_name, account.last_name]
      .filter((name): name is string => Boolean(name))
      .join(" ") || "-"
  )
}

function getSortValue(account: PendingAccount, key: SortKey) {
  switch (key) {
    case "created":
      return new Date(account.created).getTime()
    case "full_name":
      return getFullName(account)
    case "artist_name":
      return account.artist_name ?? ""
    case "approved":
      return account.approved ? new Date(account.approved).getTime() : 0
    case "approved_by":
      return account.approved_by ?? ""
    default:
      return ""
  }
}

const PendingAccountsTable = ({ accounts }: Props) => {
  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems: pagedAccounts,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<PendingAccount, SortKey>(
    accounts,
    "approved",
    "desc",
    getSortValue
  )

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages, setCurrentPage])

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
            pendingAccountStyles.tableHeader
          )}
        >
          {(
            [
              { key: "created", label: "date created" },
              { key: "full_name", label: "name" },
              { key: "artist_name", label: "artist name" },
              { key: "comment", label: "comment", sortable: false },
              { key: "approved", label: "approval date", sortable: true },
              { key: "approved_by", label: "approved by", sortable: true },
            ] as {
              key: SortKey | "comment"
              label: string
              sortable?: boolean
            }[]
          ).map(({ key, label }) => (
            <div
              key={key}
              className={classnames(
                styles.tableCell,
                key === "comment"
                  ? styles.headerIconCell
                  : styles.headerCellWithSort
              )}
            >
              {key === "comment" ? (
                <Image
                  src={commentIcon}
                  alt={label}
                  width={22}
                  height={22}
                  className={pendingAccountStyles.commentIcon}
                />
              ) : (
                <>
                  <span className={styles.headerLabel}>{label}</span>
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
                </>
              )}
            </div>
          ))}
        </div>

        <div className={styles.tableBody}>
          {pagedAccounts.length === 0 && (
            <div className={styles.emptyState}>no pending accounts</div>
          )}
          {pagedAccounts.map((account) => {
            const fullName = getFullName(account)
            const artistName = account.artist_name ?? "-"
            const hasComment = !!(account.comment ?? "").trim()

            return (
              <div
                className={classnames(
                  styles.tableRow,
                  pendingAccountStyles.tableRow
                )}
                key={account.member_id}
              >
                <div className={styles.tableCell}>
                  {formatDate(account.created)}
                </div>
                <div className={styles.tableCell} title={fullName}>
                  {fullName}
                </div>
                <div className={styles.tableCell} title={artistName}>
                  {artistName}
                </div>
                <div
                  className={classnames(
                    styles.tableCell,
                    styles.headerIconCell
                  )}
                >
                  {hasComment ? (
                    <Image
                      src={commentIcon}
                      alt="has comment"
                      width={24}
                      height={24}
                      className={pendingAccountStyles.commentIcon}
                    />
                  ) : null}
                </div>
                <div className={styles.tableCell}>
                  {formatDate(account.approved)}
                </div>
                <div className={styles.tableCell}>
                  {account.approved_by ?? "-"}
                </div>
              </div>
            )
          })}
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

export default PendingAccountsTable
