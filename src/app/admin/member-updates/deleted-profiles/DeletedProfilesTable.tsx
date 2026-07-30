"use client"

import type { DeletedProfile } from "@/interfaces/models/deletedProfile"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import { useSortedPager } from "@/hooks/useSortedPager"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import CopyIcon from "@/components/shared/CopyIcon"
import MaskedIcon from "@/components/shared/MaskedIcon"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import deletedProfilesStyles from "./DeletedProfilesTable.module.scss"
import DeletedProfileDetail from "./DeletedProfileDetail"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey = "ts" | "display_name" | "member_id"
type StaticColumnKey = "greeting_name" | "email_address"
type HeaderConfig =
  | { key: SortKey; label: string; sortable: true }
  | { key: StaticColumnKey; label: string; sortable: false }
  | { key: "comment"; label: string; sortable: false; icon: true }

interface Props {
  profiles: DeletedProfile[]
}

const HEADERS: HeaderConfig[] = [
  { key: "ts", label: "timestamp", sortable: true },
  { key: "member_id", label: "id", sortable: true },
  { key: "display_name", label: "display name", sortable: true },
  { key: "greeting_name", label: "greeting name", sortable: false },
  { key: "email_address", label: "email address", sortable: false },
  { key: "comment", label: "comment", sortable: false, icon: true },
]

function getSortValue(profile: DeletedProfile, key: SortKey | "comment") {
  switch (key) {
    case "ts":
      return new Date(profile.ts).getTime()
    case "display_name":
      return profile.display_name ?? ""
    case "member_id":
      return profile.member_id
    case "comment":
      return profile.comment ? 0 : 1
    default:
      return ""
  }
}

function formatTimestamp(timestamp: Date) {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function getProfileKey(profile: DeletedProfile) {
  return `${profile.member_id}-${new Date(profile.ts).toISOString()}`
}

const DeletedProfilesTable = ({ profiles }: Props) => {
  const [selectedProfileKey, setSelectedProfileKey] = useState<string | null>(
    null
  )
  const [copiedProfileKey, setCopiedProfileKey] = useState<string | null>(null)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)

  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems: pagedProfiles,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<DeletedProfile, SortKey | "comment">(
    profiles,
    "ts",
    "desc",
    getSortValue
  )

  const commentActive = sortKey === "comment"
  const handleCommentSort = () => {
    if (!commentActive) {
      toggleSort("comment")
    }
  }

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages, setCurrentPage])

  useEffect(() => {
    if (selectedProfileKey === null) {
      return
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        selectedRowGroupRef.current &&
        !selectedRowGroupRef.current.contains(event.target as Node)
      ) {
        setSelectedProfileKey(null)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [selectedProfileKey])

  async function handleCopyEmail(email: string | null, profileKey: string) {
    if (!email) {
      return
    }
    await navigator.clipboard.writeText(email)
    setCopiedProfileKey(profileKey)
    setTimeout(() => setCopiedProfileKey(null), 250)
  }

  const handleRowSelect = (profileKey: string) => {
    setSelectedProfileKey((prev) => (prev === profileKey ? null : profileKey))
  }

  return (
    <div
      className={classnames(
        styles.wrapper,
        selectedProfileKey !== null && deletedProfilesStyles.wrapperDetailOpen
      )}
    >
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
            deletedProfilesStyles.tableHeader
          )}
        >
          {HEADERS.map(({ key, label, sortable }) => {
            if (key === "comment") {
              return (
                <div
                  key={key}
                  className={classnames(
                    styles.tableCell,
                    styles.headerIconCell
                  )}
                >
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
                </div>
              )
            }

            return (
              <div
                key={key}
                className={classnames(
                  styles.tableCell,
                  sortable && styles.headerCellWithSort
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
            )
          })}
        </div>

        <div className={styles.tableBody}>
          {pagedProfiles.length === 0 && (
            <div className={styles.emptyState}>no deleted profiles</div>
          )}
          {pagedProfiles.map((profile) => {
            const profileKey = getProfileKey(profile)
            const isSelected = profileKey === selectedProfileKey

            return (
              <div
                className={classnames(
                  styles.rowGroup,
                  isSelected && styles.rowGroupSelected
                )}
                key={profileKey}
                ref={isSelected ? selectedRowGroupRef : undefined}
              >
                <div
                  className={classnames(
                    isSelected
                      ? deletedProfilesStyles.tableRowSelected
                      : deletedProfilesStyles.tableRow
                  )}
                  onClick={() => handleRowSelect(profileKey)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleRowSelect(profileKey)
                    }
                  }}
                >
                  <div className={styles.tableCell}>
                    {formatTimestamp(profile.ts)}
                  </div>
                  <div className={styles.tableCell}>{profile.member_id}</div>
                  <div className={styles.tableCell}>{profile.display_name}</div>
                  <div className={styles.tableCell}>
                    {profile.greeting_name ?? "-"}
                  </div>
                  <div className={styles.tableCell}>
                    {profile.email_address ? (
                      <span className={deletedProfilesStyles.emailCellContent}>
                        <button
                          type="button"
                          className={deletedProfilesStyles.copyEmailButton}
                          onClick={(event) => {
                            event.preventDefault()
                            event.stopPropagation()
                            void handleCopyEmail(
                              profile.email_address,
                              profileKey
                            )
                          }}
                          aria-label="copy email address"
                        >
                          <CopyIcon
                            copied={copiedProfileKey === profileKey}
                            alt="copy email"
                          />
                        </button>
                        <span className={deletedProfilesStyles.emailText}>
                          {profile.email_address}
                        </span>
                      </span>
                    ) : (
                      "-"
                    )}
                  </div>
                  <div
                    className={classnames(
                      styles.tableCell,
                      styles.headerIconCell
                    )}
                  >
                    {(profile.comment ?? "") ? (
                      <MaskedIcon
                        src={commentIcon}
                        width={22}
                        height={22}
                        color="black"
                        alt="has comment"
                      />
                    ) : null}
                  </div>
                </div>
                {isSelected && <DeletedProfileDetail profile={profile} />}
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

export default DeletedProfilesTable
