"use client"

import type { JoinRequest } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import JoinRequestDetail from "./JoinRequestDetail"
import { formatDate } from "@/lib/timeFormat"
import { useSortedPager } from "@/hooks/useSortedPager"
import { PaginationFooter } from "@/components/admin/PaginationFooter"

import styles from "./JoinRequestsTable.module.scss"
import formStyles from "@/components/form/Form.module.scss"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey = "created" | "artist_name" | "special_gender"

interface Props {
  requests: JoinRequest[]
  linkValidity: string
  variant?: "complete" | "incomplete"
}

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

const JoinRequestsTable = ({
  requests,
  linkValidity,
  variant = "complete",
}: Props) => {
  const [tableRequests, setTableRequests] = useState(requests)
  const [selectedId, setSelectedId] = useState<number | null>(null)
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
  } = useSortedPager<JoinRequest, SortKey>(
    tableRequests,
    "created",
    "asc",
    getSortValue
  )

  useEffect(() => {
    async function handleDetailClosed() {
      await reloadRequests()
    }
    if (selectedId === null && previousSelectedId.current !== null) {
      handleDetailClosed()
    }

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
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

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

  useEffect(() => {
    if (!requestToDelete) {
      return
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        deleteModalRef.current &&
        !deleteModalRef.current.contains(event.target as Node)
      ) {
        setRequestToDelete(null)
        setDeleteRequestError(null)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [requestToDelete])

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
    const response = await fetch("/api/admin/join-requests/", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
    if (!response.ok) {
      return
    }
    const result = await response.json()
    const activeFilter =
      variant === "incomplete"
        ? (request: JoinRequest) =>
            request.email_verified === null || request.email_verified === ""
        : (request: JoinRequest) => !!request.email
    setTableRequests(
      result.requests.filter(activeFilter).map((request: JoinRequest) => ({
        ...request,
        created: new Date(request.created),
      }))
    )
  }

  async function acceptRequest(
    { member_id }: JoinRequest,
    { intro, outro }: { intro: string; outro: string }
  ) {
    const response = await fetch(
      `/api/admin/join-requests/${member_id}/accept`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intro, outro }),
      }
    )
    if (!response.ok) {
      return
    }
    setSelectedId(null)
  }

  async function declineRequest(
    { member_id }: JoinRequest,
    payload: { message: string } | { intro: string; outro: string }
  ) {
    const response = await fetch(
      `/api/admin/join-requests/${member_id}/decline`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    )
    if (!response.ok) {
      return
    }
    setSelectedId(null)
  }

  function deleteRequest(request: JoinRequest) {
    setDeleteRequestError(null)
    setRequestToDelete(request)
  }

  const selectedIsDuplicate =
    (tableRequests.find((request) => request.member_id === selectedId)
      ?.possible_duplicates?.length ?? 0) > 0

  return (
    <div
      className={classnames(
        styles.wrapper,
        selectedId !== null &&
          (selectedIsDuplicate
            ? styles.wrapperDetailOpenTall
            : styles.wrapperDetailOpen)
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
        <div className={styles.tableHeader}>
          {(
            [
              { key: "created", label: "date created", sortable: true },
              { key: "full_name", label: "name", sortable: false },
              { key: "artist_name", label: "artist name", sortable: true },
              {
                key: "special_gender",
                label: "gender",
                sortable: true,
                extraClass: styles.genderColumnCell,
              },
              { key: "comment", label: "comment", sortable: false, icon: true },
              { key: "locked_by", label: "locked by", sortable: false },
            ] as {
              key: SortKey | "full_name" | "comment" | "locked_by"
              label: string
              sortable: boolean
              icon?: boolean
              extraClass?: string
            }[]
          ).map(({ key, label, sortable, icon, extraClass }) => (
            <div
              key={key}
              className={classnames(
                styles.tableCell,
                icon ? styles.headerIconCell : styles.headerCellWithSort,
                extraClass
              )}
            >
              {icon ? (
                <Image src={commentIcon} alt={label} width={22} height={22} />
              ) : sortable ? (
                <>
                  <span className={styles.headerLabel}>{label}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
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
                </>
              ) : (
                <span className={styles.headerLabel}>{label}</span>
              )}
            </div>
          ))}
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
            const dups = request.possible_duplicates ?? []
            const nameMatched = dups.some((d) => d.matched_on.includes("name"))
            const artistMatched = dups.some((d) =>
              d.matched_on.includes("artist name")
            )
            const dupTitle =
              dups.length > 0
                ? `possible existing member${dups.length > 1 ? "s" : ""}, check before approving`
                : undefined
            // flag each column that actually matched; fall back to the name
            // cell if the only match came from something else (e.g. email) so a
            // flagged row is never left with no visible marker
            const nameFlag = nameMatched || (dups.length > 0 && !artistMatched)
            const artistFlag = artistMatched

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
                  <div className={classnames(styles.tableCell, styles.dupCell)}>
                    {nameFlag && (
                      <span
                        className={styles.dupFlag}
                        tabIndex={0}
                        aria-label={dupTitle}
                      >
                        !
                        <span className={styles.dupTooltip} role="tooltip">
                          {dupTitle}
                        </span>
                      </span>
                    )}
                    <span className={styles.cellText} title={fullName}>
                      {fullName}
                    </span>
                  </div>
                  <div className={classnames(styles.tableCell, styles.dupCell)}>
                    {artistFlag && (
                      <span
                        className={styles.dupFlag}
                        tabIndex={0}
                        aria-label={dupTitle}
                      >
                        !
                        <span className={styles.dupTooltip} role="tooltip">
                          {dupTitle}
                        </span>
                      </span>
                    )}
                    <span className={styles.cellText} title={artistName}>
                      {artistName}
                    </span>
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
                      styles.headerIconCell
                    )}
                  >
                    {hasComment ? (
                      <Image
                        src={commentIcon}
                        alt="has comment"
                        width={22}
                        height={22}
                        className={styles.commentIndicator}
                      />
                    ) : null}
                  </div>
                  <div className={classnames(styles.tableCell)}>
                    {request.locked_by ?? ""}
                  </div>
                </div>
                {isSelected && (
                  <JoinRequestDetail
                    request={request}
                    linkValidity={linkValidity}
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
