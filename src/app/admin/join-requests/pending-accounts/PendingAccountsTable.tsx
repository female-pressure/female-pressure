"use client"

import type { PendingAccount } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import PageSizeControl from "@/components/admin/PageSizeControl"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import MaskedIcon from "@/components/shared/MaskedIcon"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import { formatDate } from "@/lib/timeFormat"
import { useSortedPager } from "@/hooks/useSortedPager"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"

import formStyles from "@/components/form/Form.module.scss"
import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import pendingAccountStyles from "./PendingAccountsTable.module.scss"
import PendingAccountDetail from "./PendingAccountDetail"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey =
  | "created"
  | "full_name"
  | "artist_name"
  | "special_gender"
  | "approved"
  | "approved_by"

interface Props {
  accounts: PendingAccount[]
  canRevoke: boolean
}

function getFullName(account: PendingAccount) {
  return (
    [account.first_name, account.last_name]
      .filter((name) => !!name)
      .join(" ") || "-"
  )
}

function getSortValue(account: PendingAccount, key: SortKey | "comment") {
  switch (key) {
    case "created":
      return new Date(account.created).getTime()
    case "full_name":
      return getFullName(account)
    case "artist_name":
      return account.artist_name ?? ""
    case "special_gender":
      return account.special_gender ? 1 : 0
    case "approved":
      return account.approved ? new Date(account.approved).getTime() : 0
    case "approved_by":
      return account.approved_by ?? ""
    case "comment":
      return account.comment ? 0 : 1
    default:
      return ""
  }
}

const PendingAccountsTable = (props: Props) => {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [accounts, setAccounts] = useState<PendingAccount[]>(props.accounts)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)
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
  } = useSortedPager<PendingAccount, SortKey | "comment">(
    accounts,
    "approved",
    "desc",
    getSortValue
  )

  const commentActive = sortKey === "comment"
  const handleCommentSort = () => {
    if (!commentActive) {
      toggleSort("comment")
    }
  }

  const updateSelectedAccount = (account: PendingAccount) =>
    setAccounts((xs) =>
      xs.map((x) => (x.member_id === selectedId ? account : x))
    )

  const { flash, clearFlash, deleteSuccess } = useFlash()

  const removeAccount = (memberId: number) => {
    setAccounts((xs) => xs.filter((x) => x.member_id !== memberId))
    setSelectedId(null)
  }

  useEffect(() => setAccounts(props.accounts), [])

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages, setCurrentPage])

  useEffect(() => {
    if (selectedId === null) {
      return
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        selectedRowGroupRef.current &&
        !selectedRowGroupRef.current.contains(event.target as Node)
      ) {
        setSelectedId(null)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [selectedId])

  const handleRowSelect = (memberId: number) => {
    setSelectedId((prev) => (prev === memberId ? null : memberId))
  }

  return (
    <div
      className={classnames(
        styles.wrapper,
        selectedId !== null &&
          (props.canRevoke
            ? pendingAccountStyles.wrapperDetailOpenTall
            : pendingAccountStyles.wrapperDetailOpen)
      )}
    >
      <PageSizeControl pageSize={pageSize} setPageSize={handlePageSizeChange} />

      <div className={styles.tableContainer}>
        <div className={pendingAccountStyles.tableHeader}>
          {(
            [
              { key: "created", label: "date created", sortable: true },
              { key: "full_name", label: "name", sortable: false },
              { key: "artist_name", label: "artist name", sortable: true },
              { key: "special_gender", label: "gender", sortable: false },
              { key: "comment", label: "comment", sortable: false },
              { key: "approved", label: "approval date", sortable: true },
              { key: "approved_by", label: "approved by", sortable: true },
            ] as {
              key: SortKey | "comment"
              label: string
              sortable?: boolean
            }[]
          ).map(({ key, label, sortable }) => (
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
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    handleCommentSort()
                  }}
                  className={styles.sortIconButton}
                  aria-label="sort by comment"
                  aria-pressed={commentActive}
                >
                  <MaskedIcon
                    src={commentIcon}
                    width={22}
                    height={22}
                    color={commentActive ? "var(--fp-accent-text)" : "black"}
                    alt=""
                  />
                </button>
              ) : sortable ? (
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
              ) : (
                <span className={styles.headerLabel}>{label}</span>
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
            const hasComment = !!(account.comment ?? "")
            const isSelected = account.member_id === selectedId

            return (
              <div
                className={classnames(
                  styles.rowGroup,
                  isSelected && styles.rowGroupSelected
                )}
                key={account.member_id}
                ref={isSelected ? selectedRowGroupRef : undefined}
              >
                <div
                  className={classnames(
                    isSelected
                      ? pendingAccountStyles.tableRowSelected
                      : pendingAccountStyles.tableRow
                  )}
                  onClick={() => handleRowSelect(account.member_id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleRowSelect(account.member_id)
                    }
                  }}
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
                      styles.genderColumnCell
                    )}
                  >
                    <div
                      className={classnames(
                        formStyles.checkBoxWrapper,
                        styles.checkboxOverride,
                        !account.special_gender && styles.checkboxMissing
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={!!account.special_gender}
                        readOnly
                        aria-label="gender yes or no"
                        onClick={(event) => event.preventDefault()}
                        onKeyDown={(event) => {
                          if (event.key === " " || event.key === "Enter") {
                            event.preventDefault()
                          }
                        }}
                      />
                    </div>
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
                        width={22}
                        height={22}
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
                {isSelected && (
                  <PendingAccountDetail
                    account={account}
                    updateAccount={updateSelectedAccount}
                    canRevoke={props.canRevoke}
                    removeAccount={removeAccount}
                    onRevoked={() => deleteSuccess("approval revoked")}
                  />
                )}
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

      <Flash flash={flash} onClear={clearFlash} />
    </div>
  )
}

export default PendingAccountsTable
