"use client"

import type { DeletedProfile } from "@/interfaces/models/deletedProfile"

import classnames from "classnames"
import Image from "next/image"
import React, { useState } from "react"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import { useSortedPager } from "@/hooks/useSortedPager"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import formStyles from "@/components/form/Form.module.scss"
import copySymbol from "../../../../../public/symbols/copySymbol.svg"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import deletedProfilesStyles from "./DeletedProfilesTable.module.scss"

type SortKey = "ts" | "display_name"
type StaticColumnKey = "member_id" | "greeting_name" | "email_address"
type HeaderConfig =
  | { key: SortKey; label: string; sortable: true }
  | { key: StaticColumnKey; label: string; sortable: false }

interface Props {
  profiles: DeletedProfile[]
}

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
  const [copiedProfileKey, setCopiedProfileKey] = useState<string | null>(null)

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
  } = useSortedPager<DeletedProfile, SortKey>(
    profiles,
    "ts",
    "desc",
    getSortValue
  )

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
