"use client"

import type { PageSize } from "@/interfaces/models/search"
import type { Route } from "next"
import type { DeceasedMemberRow } from "@/db/models/adminInfoModel"

import classnames from "classnames"
import Image from "next/image"
import Link from "next/link"
import React, { useEffect, useMemo, useState } from "react"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import SearchInput from "@/components/search/SearchInput"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import { useSortedPager } from "@/hooks/useSortedPager"
import { normalizeForSearch } from "@/lib/search"
import clearSymbol from "../../../../../public/symbols/clearSymbol.svg"

import tableStyles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import selectorStyles from "@/components/search/search.module.scss"
import styles from "./DeceasedMembersTable.module.scss"

type SortKey =
  | "member_id"
  | "display_name"
  | "name"
  | "city"
  | "country"
  | "year_deceased"
type HeaderConfig = { key: SortKey; label: string }

const HEADERS: HeaderConfig[] = [
  { key: "member_id", label: "member id" },
  { key: "display_name", label: "display name" },
  { key: "name", label: "name" },
  { key: "city", label: "city" },
  { key: "country", label: "country" },
  { key: "year_deceased", label: "deceased" },
]

interface Props {
  members: DeceasedMemberRow[]
}

function getSortValue(member: DeceasedMemberRow, key: SortKey) {
  switch (key) {
    case "member_id":
      return member.member_id
    case "display_name":
      return member.display_name ?? ""
    case "name":
      return member.name ?? ""
    case "city":
      return member.city ?? ""
    case "country":
      return member.country ?? ""
    case "year_deceased":
      return member.year_deceased ?? 0
    default:
      return ""
  }
}

function matchesTerm(member: DeceasedMemberRow, term: string) {
  if (!term) {
    return true
  }
  const normalizedTerm = normalizeForSearch(term)
  return [
    member.member_id.toString(),
    member.display_name,
    member.name,
    member.nickname,
    member.city,
    member.country,
    member.year_deceased?.toString(),
    ...member.workfields,
    ...member.musicgenres,
  ].some(
    (value) =>
      value != null && normalizeForSearch(value).includes(normalizedTerm)
  )
}

const DeceasedMembersTable = ({ members }: Props) => {
  const [term, setTerm] = useState("")

  const filteredMembers = useMemo(
    () => members.filter((member) => matchesTerm(member, term)),
    [members, term]
  )

  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems: pagedMembers,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<DeceasedMemberRow, SortKey>(
    filteredMembers,
    "display_name",
    "asc",
    getSortValue
  )

  useEffect(() => {
    setCurrentPage(0)
  }, [filteredMembers.length, pageSize, setCurrentPage, sortDirection, sortKey])

  return (
    <div className={classnames(tableStyles.wrapper, styles.wrapper)}>
      <div className={styles.searchControl}>
        <SearchInput
          autoFocus
          placeholder="search deceased members by names, work fields, music genres, former locations..."
          value={term}
          onChange={setTerm}
          type="full-width"
        />
      </div>

      <div className={styles.controls}>
        <div className={styles.resultsSummary}>
          <div>
            {filteredMembers.length}{" "}
            {filteredMembers.length === 1 ? "result" : "results"}
          </div>
          {term && (
            <div className={styles.filterPills}>
              <div
                className={classnames(
                  selectorStyles.tag,
                  selectorStyles.textTag
                )}
              >
                <span>{term} </span>
                <Image
                  src={clearSymbol}
                  alt="clear symbol"
                  className={selectorStyles.removeTagButton}
                  onClick={() => setTerm("")}
                />
              </div>
            </div>
          )}
        </div>
        <div className={styles.controlSelectors}>
          <div className={tableStyles.pageSizeControlRow}>
            <span className={tableStyles.pageSizeControlLabel}>show</span>
            <PageSizeSelector
              pageSize={pageSize}
              setPageSize={(nextPageSize: PageSize) =>
                handlePageSizeChange(nextPageSize)
              }
            />
          </div>
        </div>
      </div>

      <div className={tableStyles.tableContainer}>
        <div
          className={classnames(tableStyles.tableHeader, styles.tableHeader)}
        >
          {HEADERS.map(({ key, label }) => (
            <div
              key={key}
              className={classnames(
                tableStyles.tableCell,
                tableStyles.headerCellWithSort
              )}
            >
              <span className={tableStyles.headerLabel}>{label}</span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  toggleSort(key)
                }}
                className={tableStyles.sortIconButton}
                aria-label={`sort by ${label}`}
              >
                <AdminSortIcon
                  active={sortKey === key}
                  direction={sortDirection}
                />
              </button>
            </div>
          ))}
        </div>

        <div className={tableStyles.tableBody}>
          {pagedMembers.length === 0 && (
            <div className={tableStyles.emptyState}>
              no deceased members found
            </div>
          )}
          {pagedMembers.map((member) => (
            <div
              className={classnames(
                tableStyles.tableRow,
                styles.tableRow,
                "deceased"
              )}
              key={member.member_id}
            >
              <div className={tableStyles.tableCell}>{member.member_id}</div>
              <div className={tableStyles.tableCell}>
                {member.profile_slug ? (
                  <Link
                    href={`/p/${member.profile_slug}` as Route}
                    className="clickLink"
                  >
                    {member.display_name ?? "-"}
                  </Link>
                ) : (
                  (member.display_name ?? "-")
                )}
              </div>
              <div className={tableStyles.tableCell}>{member.name ?? "-"}</div>
              <div className={tableStyles.tableCell}>{member.city ?? "-"}</div>
              <div className={tableStyles.tableCell}>
                {member.country ?? "-"}
              </div>
              <div className={tableStyles.tableCell}>
                {member.year_deceased ?? "-"}
              </div>
            </div>
          ))}
        </div>
      </div>

      <PaginationFooter
        pages={pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        onShowAll={() => handlePageSizeChange("all")}
      />
    </div>
  )
}

export default DeceasedMembersTable
