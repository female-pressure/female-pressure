"use client"

import type { PageSize } from "@/interfaces/models/search"
import type { Route } from "next"
import React, { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Pager from "@/components/search/Pager"
import PageSizeSelector from "@/components/search/PageSizeSelector"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import adminStyles from "./AdminsTable.module.scss"
import sortSymbol from "../../../../../public/symbols/sortSymbol.svg"

import type { AdminRow } from "@/db/models/adminInfoModel"

type SortKey = "member_id" | "greeting" | "display_name" | "admin_status"
type SortDirection = "asc" | "desc"
type RoleFilter = "all" | "approval" | "admin" | "superadmin"

const ROLE_FILTERS: { key: RoleFilter; label: string }[] = [
  { key: "all", label: "all" },
  { key: "approval", label: "approval" },
  { key: "admin", label: "admin" },
  { key: "superadmin", label: "superadmin" },
]

interface Props {
  admins: AdminRow[]
  initialRole: string
}

function getSortValue(admin: AdminRow, key: SortKey) {
  switch (key) {
    case "member_id":
      return admin.member_id
    case "greeting":
      return admin.greeting ?? ""
    case "display_name":
      return admin.display_name ?? ""
    case "admin_status":
      return admin.admin_status ?? ""
    default:
      return ""
  }
}

const AdminsTable = ({ admins, initialRole }: Props) => {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>(
    (initialRole as RoleFilter) ?? "all"
  )
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [sortKey, setSortKey] = useState<SortKey>("greeting")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [currentPage, setCurrentPage] = useState(0)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)

  const filteredAdmins = useMemo(() => {
    if (roleFilter === "all") {
      return admins
    }
    return admins.filter((a) => a.admin_status === roleFilter)
  }, [admins, roleFilter])

  const sortedAdmins = useMemo(() => {
    const copy = [...filteredAdmins]
    copy.sort((a, b) => {
      const aVal = getSortValue(a, sortKey)
      const bVal = getSortValue(b, sortKey)
      if (aVal < bVal) {
        return sortDirection === "asc" ? -1 : 1
      }
      if (aVal > bVal) {
        return sortDirection === "asc" ? 1 : -1
      }
      return 0
    })
    return copy
  }, [filteredAdmins, sortKey, sortDirection])

  const pages = useMemo(
    () => (pageSize === "all" ? 0 : Math.ceil(sortedAdmins.length / pageSize)),
    [pageSize, sortedAdmins.length]
  )

  const pagedAdmins = useMemo(() => {
    if (pageSize === "all") {
      return sortedAdmins
    }
    const start = currentPage * pageSize
    return sortedAdmins.slice(start, start + pageSize)
  }, [currentPage, pageSize, sortedAdmins])

  useEffect(() => {
    setCurrentPage(0)
    setSelectedId(null)
  }, [roleFilter])

  useEffect(() => {
    setCurrentPage(0)
  }, [sortKey, sortDirection])

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  useEffect(() => {
    if (selectedId === null) {
      return
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (!selectedRowGroupRef.current) {
        return
      }
      if (!selectedRowGroupRef.current.contains(event.target as Node)) {
        setSelectedId(null)
      }
    }
    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [selectedId])

  const toggleSort = (nextKey: SortKey) => {
    if (nextKey === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(nextKey)
    setSortDirection("asc")
  }

  const handleRowSelect = (memberId: number) => {
    setSelectedId((prev) => (prev === memberId ? null : memberId))
  }

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  return (
    <div className={styles.wrapper}>
      <div className={adminStyles.controls}>
        <div className={adminStyles.filterButtons}>
          {ROLE_FILTERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className={`${adminStyles.filterButton} ${
                roleFilter === key ? adminStyles.filterButtonActive : ""
              }`}
              onClick={() => setRoleFilter(key)}
            >
              {label} [
              {key === "all"
                ? admins.length
                : admins.filter((a) => a.admin_status === key).length}
              ]
            </button>
          ))}
        </div>
        <div className={adminStyles.pageSizeControlRow}>
          <span className={styles.pageSizeControlLabel}>show</span>
          <PageSizeSelector
            pageSize={pageSize}
            setPageSize={handlePageSizeChange}
          />
        </div>
      </div>

      <div className={styles.tableContainer}>
        <div className={adminStyles.tableHeader}>
          <div className={`${styles.tableCell} ${styles.headerCellWithSort}`}>
            <span className={styles.headerLabel}>member id</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("member_id")
              }}
              className={styles.sortIconButton}
              aria-label="sort by member id"
            >
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "member_id" ? styles.sortIconActive : undefined
                }
              />
            </button>
          </div>
          <div className={`${styles.tableCell} ${styles.headerCellWithSort}`}>
            <span className={styles.headerLabel}>greeting name</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("greeting")
              }}
              className={styles.sortIconButton}
              aria-label="sort by greeting name"
            >
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "greeting" ? styles.sortIconActive : undefined
                }
              />
            </button>
          </div>
          <div className={`${styles.tableCell} ${styles.headerCellWithSort}`}>
            <span className={styles.headerLabel}>display name</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("display_name")
              }}
              className={styles.sortIconButton}
              aria-label="sort by display name"
            >
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "display_name" ? styles.sortIconActive : undefined
                }
              />
            </button>
          </div>
          <div className={`${styles.tableCell} ${styles.headerCellWithSort}`}>
            <span className={styles.headerLabel}>admin status</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("admin_status")
              }}
              className={styles.sortIconButton}
              aria-label="sort by admin status"
            >
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "admin_status" ? styles.sortIconActive : undefined
                }
              />
            </button>
          </div>
        </div>

        <div className={styles.tableBody}>
          {pagedAdmins.length === 0 && (
            <div className={styles.emptyState}>no admins found</div>
          )}
          {pagedAdmins.map((admin) => {
            const isSelected = admin.member_id === selectedId
            return (
              <div
                key={admin.member_id}
                className={`${styles.rowGroup} ${
                  isSelected ? styles.rowGroupSelected : ""
                }`}
                ref={isSelected ? selectedRowGroupRef : undefined}
              >
                <div
                  className={
                    isSelected
                      ? adminStyles.tableRowSelected
                      : adminStyles.tableRow
                  }
                  onClick={() => handleRowSelect(admin.member_id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleRowSelect(admin.member_id)
                    }
                  }}
                >
                  <div className={styles.tableCell}>{admin.member_id}</div>
                  <div className={styles.tableCell}>
                    {admin.greeting ?? "-"}
                  </div>
                  <div className={styles.tableCell}>
                    {admin.display_name && admin.profile_slug ? (
                      <Link
                        href={`/p/${admin.profile_slug}` as Route}
                        className="clickLink"
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {admin.display_name}
                      </Link>
                    ) : (
                      (admin.display_name ?? "-")
                    )}
                  </div>
                  <div className={styles.tableCell}>{admin.admin_status}</div>
                </div>

                {isSelected && (
                  <div className={adminStyles.adminDetailPanel}>
                    <div className={adminStyles.detailGrid}>
                      <div className={adminStyles.detailItem}>
                        <span className={styles.detailLabel}>email</span>
                        <span>
                          <Link
                            href={`mailto:${admin.email}` as Route}
                            className="clickLink"
                          >
                            {admin.email}
                          </Link>
                        </span>
                      </div>

                      <div className={adminStyles.detailItem}>
                        <span className={styles.detailLabel}>phone</span>
                        <span>{admin.phone ?? "-"}</span>
                      </div>

                      <div className={adminStyles.detailItem}>
                        <span className={styles.detailLabel}>web link</span>
                        <span>
                          <Link
                            href={admin.web_link as Route}
                            className="clickLink"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {admin.web_link}
                          </Link>
                        </span>
                      </div>

                      <div className={adminStyles.detailItem}>
                        <span className={styles.detailLabel}>location</span>
                        <div className={adminStyles.locationList}>
                          {admin.locations.slice(0, 3).map((location) => (
                            <div key={location}>{location}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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

export default AdminsTable
