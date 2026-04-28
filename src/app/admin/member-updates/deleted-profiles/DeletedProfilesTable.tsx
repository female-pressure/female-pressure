"use client"

import type { PageSize } from "@/interfaces/models/search"
import type { DeletedProfile } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import Image from "next/image"
import React, { useMemo, useState } from "react"
import Pager from "@/components/search/Pager"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import formStyles from "@/components/form/Form.module.scss"
import copySymbol from "../../../../../public/symbols/copySymbol.svg"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import deletedProfilesStyles from "./DeletedProfilesTable.module.scss"

type SortKey = "ts" | "display_name"
type SortDirection = "asc" | "desc"
type StaticColumnKey = "member_id" | "greeting_name" | "email_address"
type HeaderConfig =
  | { key: SortKey; label: string; sortable: true }
  | { key: StaticColumnKey; label: string; sortable: false }

interface Props {
  profiles: DeletedProfile[]
}

const DEFAULT_PAGE_SIZE: PageSize = 10

const HEADERS: HeaderConfig[] = [
  { key: "ts", label: "timestamp", sortable: true },
  { key: "member_id", label: "member id", sortable: false },
  { key: "greeting_name", label: "greeting name", sortable: false },
  { key: "display_name", label: "artist name", sortable: true },
  { key: "email_address", label: "email address", sortable: false },
]

function getSortValue(profile: DeletedProfile, key: SortKey) {
  switch (key) {
    case "ts":
      return new Date(profile.ts).getTime()
    case "display_name":
      return profile.display_name ?? ""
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
  const [sortKey, setSortKey] = useState<SortKey>("ts")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [copiedProfileKey, setCopiedProfileKey] = useState<string | null>(null)

  const sortedProfiles = useMemo(
    () =>
      [...profiles].sort((a, b) => {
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
    [profiles, sortDirection, sortKey]
  )

  const pages = useMemo(
    () =>
      pageSize === "all" ? 0 : Math.ceil(sortedProfiles.length / pageSize),
    [pageSize, sortedProfiles.length]
  )

  const pagedProfiles = useMemo(() => {
    if (pageSize === "all") {
      return sortedProfiles
    }
    const start = currentPage * pageSize
    return sortedProfiles.slice(start, start + pageSize)
  }, [currentPage, pageSize, sortedProfiles])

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

  async function handleCopyEmail(email: string | null, profileKey: string) {
    if (!email) {
      return
    }
    await navigator.clipboard.writeText(email)
    setCopiedProfileKey(profileKey)
    setTimeout(() => setCopiedProfileKey(null), 250)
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
            deletedProfilesStyles.tableHeader
          )}
        >
          {HEADERS.map(({ key, label, sortable }) => (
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
          ))}
        </div>

        <div className={styles.tableBody}>
          {pagedProfiles.length === 0 && (
            <div className={styles.emptyState}>no deleted profiles</div>
          )}
          {pagedProfiles.map((profile) => {
            const profileKey = getProfileKey(profile)
            return (
              <div
                className={classnames(
                  styles.tableRow,
                  deletedProfilesStyles.tableRow
                )}
                key={profileKey}
              >
                <div className={styles.tableCell}>
                  {formatTimestamp(profile.ts)}
                </div>
                <div className={styles.tableCell}>{profile.member_id}</div>
                <div className={styles.tableCell}>
                  {profile.greeting_name ?? "-"}
                </div>
                <div className={styles.tableCell}>
                  {profile.display_name ?? "-"}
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
                        <Image
                          src={copySymbol}
                          alt="copy email"
                          width={16}
                          height={16}
                          className={classnames(formStyles.copyIcon, {
                            [formStyles.iconCopied]:
                              copiedProfileKey === profileKey,
                          })}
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
              </div>
            )
          })}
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

export default DeletedProfilesTable
