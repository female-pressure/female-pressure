"use client"

import type {
  DeclinedApplication,
  DeclineType,
} from "@/interfaces/models/declinedApplication"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import PageSizeControl from "@/components/admin/PageSizeControl"
import TableTooltip from "@/components/admin/TableTooltip"
import { useSortedPager } from "@/hooks/useSortedPager"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import MaskedIcon from "@/components/shared/MaskedIcon"
import LocalDateTime from "@/components/shared/LocalDateTime"
import { useClickOutside } from "@/hooks/useClickOutside"

import formStyles from "@/components/form/Form.module.scss"
import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import declinedStyles from "./DeclinedApplicationsTable.module.scss"
import DeclinedApplicationDetail from "./DeclinedApplicationDetail"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey = "created" | "member_id" | "display_name" | "decline_type" | "ts"
type ColumnKey = SortKey | "full_name" | "special_gender" | "comment"

interface Props {
  applications: DeclinedApplication[]
}

const HEADERS: { key: ColumnKey; label: string; sortable?: true }[] = [
  { key: "created", label: "date created", sortable: true },
  { key: "member_id", label: "id", sortable: true },
  { key: "full_name", label: "name" },
  { key: "display_name", label: "artist name", sortable: true },
  { key: "special_gender", label: "gender" },
  { key: "comment", label: "comment" },
  { key: "decline_type", label: "decline type", sortable: true },
  { key: "ts", label: "decline date", sortable: true },
]

const DECLINE_TYPE_LABELS: Record<DeclineType, string> = {
  standard: "standard",
  duplicate: "duplicate",
  possible_duplicate: "possible duplicate",
}

// no type: deleted without a mail
const declineTypeLabel = (type: DeclineType | null) =>
  type ? DECLINE_TYPE_LABELS[type] : "deleted"

const fullName = ({ first_name, last_name }: DeclinedApplication) =>
  [first_name, last_name].filter(Boolean).join(" ") || "-"

function getSortValue(
  application: DeclinedApplication,
  key: SortKey | "comment"
) {
  switch (key) {
    case "created":
      return application.created ? new Date(application.created).getTime() : 0
    case "member_id":
      return application.member_id
    case "display_name":
      return application.display_name ?? ""
    case "decline_type":
      return declineTypeLabel(application.decline_type)
    case "ts":
      return new Date(application.ts).getTime()
    case "comment":
      return application.comment ? 0 : 1
  }
}

// a member_id is deleted only once
const rowKey = (application: DeclinedApplication) => application.member_id

const DeclinedApplicationsTable = ({ applications }: Props) => {
  const router = useRouter()
  useRefreshWhenVisible(() => router.refresh())
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)

  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<DeclinedApplication, SortKey | "comment">(
    applications,
    "ts",
    "desc",
    getSortValue
  )

  const commentActive = sortKey === "comment"

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages, setCurrentPage])

  useClickOutside(
    [selectedRowGroupRef],
    [() => setSelectedId(null)],
    [selectedId !== null]
  )

  const handleRowSelect = (id: number) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  return (
    <div
      className={classnames(
        styles.wrapper,
        selectedId !== null && declinedStyles.wrapperDetailOpen
      )}
    >
      <PageSizeControl pageSize={pageSize} setPageSize={handlePageSizeChange} />

      <div className={styles.tableContainer}>
        <div className={classnames(styles.tableHeader, declinedStyles.grid)}>
          {HEADERS.map(({ key, label, sortable }) => (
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
                    if (!commentActive) {
                      toggleSort("comment")
                    }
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
              ) : (
                <>
                  <span className={styles.headerLabel}>{label}</span>
                  {sortable && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        toggleSort(key as SortKey)
                      }}
                      className={styles.sortIconButton}
                      aria-label={`sort by ${label}`}
                    >
                      <AdminSortIcon
                        active={sortKey === key}
                        direction={sortDirection}
                      />
                    </button>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        <div className={styles.tableBody}>
          {pagedItems.length === 0 && (
            <div className={styles.emptyState}>no declined applications</div>
          )}
          {pagedItems.map((application) => {
            const id = rowKey(application)
            const isSelected = id === selectedId
            const name = fullName(application)
            const artistName = application.display_name || "-"

            return (
              <div
                className={classnames(
                  styles.rowGroup,
                  isSelected && styles.rowGroupSelected
                )}
                key={id}
                ref={isSelected ? selectedRowGroupRef : undefined}
              >
                <div
                  className={classnames(
                    declinedStyles.grid,
                    declinedStyles.tableRow,
                    isSelected && declinedStyles.tableRowSelected
                  )}
                  onClick={() => handleRowSelect(id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleRowSelect(id)
                    }
                  }}
                >
                  <div className={styles.tableCell}>
                    <LocalDateTime date={application.created} />
                  </div>
                  <div className={styles.tableCell}>
                    {application.member_id}
                  </div>
                  <div className={styles.tableCell}>
                    <TableTooltip text={name} truncated>
                      {name}
                    </TableTooltip>
                  </div>
                  <div className={styles.tableCell}>
                    <TableTooltip text={artistName} truncated>
                      {artistName}
                    </TableTooltip>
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
                        !application.special_gender && styles.checkboxMissing
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={!!application.special_gender}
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
                    {application.comment ? (
                      <TableTooltip text={application.comment} verbatim>
                        <MaskedIcon
                          src={commentIcon}
                          width={22}
                          height={22}
                          color="black"
                          alt="has comment"
                        />
                      </TableTooltip>
                    ) : null}
                  </div>
                  <div className={styles.tableCell}>
                    {declineTypeLabel(application.decline_type)}
                  </div>
                  <div className={styles.tableCell}>
                    <LocalDateTime date={application.ts} />
                  </div>
                </div>
                {isSelected && (
                  <DeclinedApplicationDetail application={application} />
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
    </div>
  )
}

export default DeclinedApplicationsTable
