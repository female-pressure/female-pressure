"use client"

import type { PageSize } from "@/interfaces/models/search"
import type { JoinRequest } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import React, { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Pager from "@/components/search/Pager"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import JoinRequestDetail from "./JoinRequestDetail"
import { formatDate } from "@/lib/formatDate"

import styles from "./JoinRequestsTable.module.scss"
import formStyles from "@/components/form/Form.module.scss"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey = "created" | "artist_name" | "special_gender"

type SortDirection = "asc" | "desc"

interface Props {
  requests: JoinRequest[]
}

const DEFAULT_PAGE_SIZE = 10

function getSortValue(request: JoinRequest, key: SortKey) {
  switch (key) {
    case "created":
      return new Date(request.created).getTime()
    case "artist_name":
      return request.artist_name ?? ""
    case "special_gender":
      return request.special_gender ? 1 : 0
    default:
      return ""
  }
}

const preventToggle = (event: React.SyntheticEvent) => event.preventDefault()

const JoinRequestsTable = ({ requests }: Props) => {
  const [tableRequests, setTableRequests] = useState(requests)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [sortKey, setSortKey] = useState<SortKey>("created")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [requestToDelete, setRequestToDelete] = useState<JoinRequest | null>(
    null
  )
  const [isDeletingRequest, setIsDeletingRequest] = useState(false)
  const [deleteRequestError, setDeleteRequestError] = useState<string | null>(
    null
  )
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false)
  const deleteModalRef = useRef<HTMLDivElement | null>(null)
  const previousSelectedId = useRef<number>(null)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)

  const sortedRequests = useMemo(
    () =>
      [...tableRequests].sort((a, b) => {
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
    [sortDirection, sortKey, tableRequests]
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

  useEffect(() => {
    if (selectedId && previousSelectedId.current !== selectedId) {
      fetch(`/api/admin/member/${selectedId}/lock`, { method: "POST" })
    }
    if (previousSelectedId.current) {
      fetch(`/api/admin/member/${previousSelectedId.current}/lock`, {
        method: "DELETE",
      })
    }
    previousSelectedId.current = selectedId
  }, [selectedId])

  useEffect(() => {
    setTableRequests(requests)
  }, [requests])

  useEffect(() => {
    setCurrentPage(0)
  }, [sortDirection, sortKey])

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
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [selectedId])

  useEffect(() => {
    if (!requestToDelete) {
      return
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (!deleteModalRef.current) {
        return
      }

      if (!deleteModalRef.current.contains(event.target as Node)) {
        setRequestToDelete(null)
        setDeleteRequestError(null)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [requestToDelete])

  const toggleSort = (nextKey: SortKey) => {
    if (nextKey === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(nextKey)
    setSortDirection("asc")
  }

  async function handleRowSelect(memberId: number) {
    const response = await fetch(`/api/admin/member/${memberId}/lock`)
    if (!response.ok) {
      return
    }
    const { result } = await response.json()
    if (result) {
      return
    }
    setSelectedId((prev) => (prev === memberId ? null : memberId))
  }

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  async function handleDeleteJoinRequest() {
    if (!requestToDelete || isDeletingRequest) {
      return
    }

    setIsDeletingRequest(true)
    setDeleteRequestError(null)
    try {
      const response = await fetch(
        `/api/admin/join-requests/${requestToDelete.member_id}`,
        { method: "DELETE" }
      )

      if (!response.ok) {
        const payload = await response.json()
        setDeleteRequestError(payload?.error ?? "could not delete join request")
        return
      }

      setTableRequests((previous) =>
        previous.filter(
          (request) => request.member_id !== requestToDelete.member_id
        )
      )
      if (selectedId === requestToDelete.member_id) {
        setSelectedId(null)
      }
      setRequestToDelete(null)
      setShowDeleteSuccess(true)
      setTimeout(() => setShowDeleteSuccess(false), 4000)
    } finally {
      setIsDeletingRequest(false)
    }
  }

  async function reloadRequests() {
    const url = "/api/admin/join-requests/"
    const response = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
    if (!response.ok) {
      return
    }
    const result = await response.json()
    setTableRequests(
      result.requests
        .filter((request: JoinRequest) => !!request.email) // only verified
        .map((request: JoinRequest) => ({
          ...request,
          created: new Date(request.created),
        }))
    )
  }

  async function acceptRequest({ member_id }: JoinRequest, message: string) {
    const url = `/api/admin/join-requests/${member_id}/accept`
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    })

    if (!response.ok) {
      return
    }
    await reloadRequests()
  }

  function declineRequest(request: JoinRequest, message: string) {
    // eslint-disable-next-line no-console
    console.error("not implemented", request, message)
  }

  function deleteRequest(request: JoinRequest) {
    setDeleteRequestError(null)
    setRequestToDelete(request)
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
        <div className={styles.tableHeader}>
          <div
            className={classnames(styles.tableCell, styles.headerCellWithSort)}
          >
            <span className={styles.headerLabel}>date created</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("created")
              }}
              className={styles.sortIconButton}
              aria-label="sort by date created"
            >
              <AdminSortIcon
                active={sortKey === "created"}
                direction={sortDirection}
              />
            </button>
          </div>
          <div className={styles.tableCell}>
            <span className={styles.headerLabel}>name</span>
          </div>
          <div
            className={classnames(styles.tableCell, styles.headerCellWithSort)}
          >
            <span className={styles.headerLabel}>artist name</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("artist_name")
              }}
              className={styles.sortIconButton}
              aria-label="sort by artist name"
            >
              <AdminSortIcon
                active={sortKey === "artist_name"}
                direction={sortDirection}
              />
            </button>
          </div>
          <div
            className={classnames(
              styles.tableCell,
              styles.headerCellWithSort,
              styles.genderColumnCell
            )}
          >
            <span className={styles.headerLabel}>gender</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggleSort("special_gender")
              }}
              className={styles.sortIconButton}
              aria-label="sort by gender"
            >
              <AdminSortIcon
                active={sortKey === "special_gender"}
                direction={sortDirection}
              />
            </button>
          </div>
          <div
            className={classnames(
              styles.tableCell,
              styles.tableCellRight,
              styles.headerIconCell
            )}
          >
            <Image src={commentIcon} alt="comment" width={22} height={22} />
          </div>
          <div className={`${styles.tableCell} ${styles.tableCellRight}`}>
            <span className={styles.headerLabel}>locked by</span>
          </div>
        </div>
        <div className={styles.tableBody}>
          {pagedRequests.length === 0 && (
            <div className={styles.emptyState}>nothing pending</div>
          )}
          {pagedRequests.map((request) => {
            const isSelected = request.member_id === selectedId
            const isGenderMissing =
              request.special_gender === false ||
              request.special_gender === null
            const hasComment = !!(request.comment ?? "").trim()
            const fullName =
              [request.first_name, request.last_name]
                .filter((name): name is string => Boolean(name))
                .join(" ") || "-"
            const artistName = request.artist_name ?? "-"
            return (
              <div
                key={request.member_id}
                className={classnames(
                  styles.rowGroup,
                  isSelected && styles.rowGroupSelected
                )}
                ref={isSelected ? selectedRowGroupRef : undefined}
              >
                <div
                  className={classnames(
                    isSelected ? styles.tableRowSelected : styles.tableRow,
                    request.locked_by && styles.tableRowLocked
                  )}
                  onClick={async () => await handleRowSelect(request.member_id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={async (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      await handleRowSelect(request.member_id)
                    }
                  }}
                >
                  <div className={styles.tableCell}>
                    {formatDate(request.created)}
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
                        isGenderMissing && styles.checkboxMissing
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={!!request.special_gender}
                        readOnly
                        aria-label="gender yes or no"
                        onClick={preventToggle}
                        onKeyDown={(event) => {
                          if (event.key === " " || event.key === "Enter") {
                            preventToggle(event)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <div
                    className={classnames(
                      styles.tableCell,
                      styles.tableCellRight
                    )}
                  >
                    {hasComment ? (
                      <Image
                        src={commentIcon}
                        alt="has comment"
                        width={16}
                        height={16}
                        className={styles.commentIndicator}
                      />
                    ) : null}
                  </div>
                  <div
                    className={classnames(
                      styles.tableCell,
                      styles.tableCellRight
                    )}
                  >
                    {request.locked_by ?? ""}
                  </div>
                </div>
                {isSelected && (
                  <JoinRequestDetail
                    request={request}
                    deleteRequest={deleteRequest}
                    acceptRequest={acceptRequest}
                    declineRequest={declineRequest}
                  />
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

      {requestToDelete && (
        <div className={styles.confirmDeleteOverlay}>
          <div className={styles.confirmDeleteModal} ref={deleteModalRef}>
            <h2 className={styles.confirmDeleteHeading}>
              delete join request?
            </h2>
            <p className={styles.confirmDeleteText}>
              this will permanently remove the pending join request.
            </p>
            {deleteRequestError && (
              <p className={styles.confirmDeleteError}>{deleteRequestError}</p>
            )}
            <div className={styles.confirmDeleteButtons}>
              <button
                type="button"
                className={classnames(
                  styles.detailActionButton,
                  styles.confirmDeleteButton
                )}
                onClick={handleDeleteJoinRequest}
                disabled={isDeletingRequest}
              >
                delete request
              </button>
              <button
                type="button"
                className={classnames(
                  styles.detailActionButton,
                  styles.confirmCancelButton
                )}
                onClick={() => {
                  setRequestToDelete(null)
                  setDeleteRequestError(null)
                }}
                disabled={isDeletingRequest}
              >
                cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteSuccess && (
        <div className={styles.confirmDeleteOverlay}>
          <div className={styles.deleteSuccessBanner}>join request deleted</div>
        </div>
      )}
    </div>
  )
}

export default JoinRequestsTable
