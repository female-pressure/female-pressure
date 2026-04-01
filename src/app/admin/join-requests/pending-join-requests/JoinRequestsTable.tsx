"use client"

import type { PageSize } from "@/interfaces/models/search"
import type { JoinRequest } from "@/interfaces/models/memberApplication"
import type { Route } from "next"
import React, { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Pager from "@/components/search/Pager"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import FlashMessage from "@/components/shared/FlashMessage"

import styles from "./JoinRequestsTable.module.scss"
import formStyles from "@/components/form/Form.module.scss"
import sortSymbol from "../../../../../public/symbols/sortSymbol.svg"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey = "created" | "artist_name" | "special_gender"

type SortDirection = "asc" | "desc"

interface Props {
  requests: JoinRequest[]
}

const DEFAULT_PAGE_SIZE = 10

const formatDate = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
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

const preventToggle = (event: React.SyntheticEvent) => {
  event.preventDefault()
}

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
  const [flashMessage, setFlashMessage] = useState<string | null>(null)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)
  const deleteModalRef = useRef<HTMLDivElement | null>(null)

  const sortedRequests = useMemo(() => {
    const copy = [...tableRequests]
    copy.sort((a, b) => {
      const aValue = getSortValue(a, sortKey)
      const bValue = getSortValue(b, sortKey)

      if (aValue < bValue) {
        return sortDirection === "asc" ? -1 : 1
      }
      if (aValue > bValue) {
        return sortDirection === "asc" ? 1 : -1
      }
      return 0
    })
    return copy
  }, [sortDirection, sortKey, tableRequests])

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

  const handleRowSelect = (memberId: number) => {
    setSelectedId((prev) => (prev === memberId ? null : memberId))
  }

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  const handleDeleteJoinRequest = async () => {
    if (!requestToDelete || isDeletingRequest) {
      return
    }

    setIsDeletingRequest(true)
    setDeleteRequestError(null)
    try {
      const response = await fetch(
        `/api/admin/join-requests/${requestToDelete.member_id}`,
        {
          method: "DELETE",
        }
      )

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string
        } | null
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
      setFlashMessage("join request deleted")
      setRequestToDelete(null)
    } finally {
      setIsDeletingRequest(false)
    }
  }

  return (
    <div className={styles.wrapper}>
      <FlashMessage
        isVisible={flashMessage !== null}
        variant="success"
        callback={() => setFlashMessage(null)}
      >
        {flashMessage}
      </FlashMessage>
      <div className={styles.pageSizeControlRow}>
        <span className={styles.pageSizeControlLabel}>show</span>
        <PageSizeSelector
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
        />
      </div>
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <div className={`${styles.tableCell} ${styles.headerCellWithSort}`}>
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
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "created" ? styles.sortIconActive : undefined
                }
              />
            </button>
          </div>
          <div className={styles.tableCell}>
            <span className={styles.headerLabel}>name</span>
          </div>
          <div className={`${styles.tableCell} ${styles.headerCellWithSort}`}>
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
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "artist_name" ? styles.sortIconActive : undefined
                }
              />
            </button>
          </div>
          <div
            className={`${styles.tableCell} ${styles.headerCellWithSort} ${styles.genderColumnCell}`}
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
              <Image
                src={sortSymbol}
                alt=""
                width={16}
                height={16}
                className={
                  sortKey === "special_gender"
                    ? styles.sortIconActive
                    : undefined
                }
              />
            </button>
          </div>
          <div
            className={`${styles.tableCell} ${styles.tableCellRight} ${styles.headerIconCell}`}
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
            const hasComment = Boolean(request.comment?.trim())
            return (
              <div
                key={request.member_id}
                className={`${styles.rowGroup} ${
                  isSelected ? styles.rowGroupSelected : ""
                }`}
                ref={isSelected ? selectedRowGroupRef : undefined}
              >
                <div
                  className={`${
                    isSelected ? styles.tableRowSelected : styles.tableRow
                  } ${request.locked_by ? styles.tableRowLocked : ""}`.trim()}
                  onClick={() => handleRowSelect(request.member_id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleRowSelect(request.member_id)
                    }
                  }}
                >
                  <div className={styles.tableCell}>
                    {formatDate(request.created)}
                  </div>
                  <div className={styles.tableCell}>
                    {[request.first_name, request.last_name]
                      .filter((name): name is string => Boolean(name))
                      .join(" ") || "-"}
                  </div>
                  <div className={styles.tableCell}>
                    {request.artist_name ?? "-"}
                  </div>
                  <div
                    className={`${styles.tableCell} ${styles.genderColumnCell}`}
                  >
                    <div
                      className={`${formStyles.checkBoxWrapper} ${styles.checkboxOverride} ${
                        isGenderMissing ? styles.checkboxMissing : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(request.special_gender)}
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
                    className={`${styles.tableCell} ${styles.tableCellRight}`}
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
                    className={`${styles.tableCell} ${styles.tableCellRight}`}
                  >
                    {request.locked_by ?? ""}
                  </div>
                </div>
                {isSelected && (
                  <div className={styles.detailPanel}>
                    <div className={styles.detailTopGrid}>
                      <div
                        className={`${styles.detailTopItem} ${styles.detailTopCellWeblink}`}
                      >
                        <span className={styles.detailLabel}>web link</span>
                        {request.web_link ? (
                          <Link
                            href={request.web_link as Route}
                            className="clickLink"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {request.web_link}
                          </Link>
                        ) : (
                          <span>-</span>
                        )}
                      </div>
                      <div
                        className={`${styles.detailTopItem} ${styles.detailTopCellMemberId}`}
                      >
                        <span className={styles.detailLabel}>member id</span>
                        <span>{request.member_id}</span>
                      </div>
                      <div
                        className={`${styles.detailTopItem} ${styles.detailTopCellEmail}`}
                      >
                        <span className={styles.detailLabel}>email</span>
                        {request.email ? (
                          <Link
                            href={`mailto:${request.email}` as Route}
                            className="clickLink"
                          >
                            {request.email}
                          </Link>
                        ) : (
                          <span>-</span>
                        )}
                      </div>
                      <div
                        className={`${styles.detailTopItem} ${styles.detailTopCellWorkfields}`}
                      >
                        <span className={styles.detailLabel}>work fields</span>
                        <div className={styles.workfields}>
                          {request.workfields?.length
                            ? request.workfields.map((field, index, array) => (
                                <React.Fragment key={field}>
                                  <span style={{ whiteSpace: "nowrap" }}>
                                    <span>{field}</span>
                                    {index < array.length - 1 ? "," : ""}
                                  </span>
                                </React.Fragment>
                              ))
                            : "-"}
                        </div>
                      </div>
                      <div className={styles.detailTopCellComment}>
                        <span className={styles.detailLabel}>comment</span>
                        <textarea
                          className={styles.detailTopCommentInput}
                          name={`admin-comment-${request.member_id}`}
                          defaultValue={request.comment ?? ""}
                          rows={4}
                          aria-label="admin comment"
                        />
                      </div>
                    </div>

                    <div className={styles.detailDivider} />

                    <div className={styles.detailActionsGrid}>
                      <div className={styles.detailColumn}>
                        <div className={styles.detailField}>
                          <span className={styles.detailLabel}>approve</span>
                          <textarea
                            className={`${styles.detailTextarea} ${styles.approveTextarea}`}
                            rows={6}
                            defaultValue={`dear ${request.first_name ?? ""},

thank you very much for your application and  welcome to our network!

please create your account using the link below:
[create account link]

this link will remain valid for 7 days.

once your account is created, you will be able to complete your profile on the female:pressure website.

all the best,
your f:p admin squad`}
                          />
                        </div>
                        <button
                          type="button"
                          className={`${styles.detailActionButton} ${styles.approveButton}`}
                          disabled={
                            !request.email_verified ||
                            request.email_verified === ""
                          }
                        >
                          approve
                        </button>
                      </div>
                      <div className={styles.detailColumn}>
                        <div className={styles.detailField}>
                          <span className={styles.detailLabel}>deny</span>
                          <textarea
                            className={`${styles.detailTextarea} ${styles.denyTextarea}`}
                            rows={6}
                            defaultValue={`dear ${request.first_name ?? ""},

thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

all the best,
your f:p admin squad`}
                          />
                        </div>
                        <button
                          type="button"
                          className={`${styles.detailActionButton} ${styles.denyButton}`}
                        >
                          deny
                        </button>
                      </div>
                      <div className={styles.detailColumn}>
                        <div className={styles.detailField}>
                          <span className={styles.detailLabel}>
                            join motive
                          </span>
                          <textarea
                            className={styles.detailTextarea}
                            rows={3}
                            defaultValue={request.join_motive ?? ""}
                          />
                        </div>
                        <div className={styles.detailField}>
                          <span className={styles.detailLabel}>
                            gender details
                          </span>
                          <textarea
                            className={styles.detailTextarea}
                            rows={3}
                            defaultValue={request.gender_explain ?? ""}
                          />
                        </div>
                        <button
                          type="button"
                          className={`${styles.detailActionButton} ${styles.discardButton}`}
                          onClick={() => {
                            setDeleteRequestError(null)
                            setRequestToDelete(request)
                          }}
                        >
                          delete request
                        </button>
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
                className={`${styles.detailActionButton} ${styles.confirmDeleteButton}`}
                onClick={handleDeleteJoinRequest}
                disabled={isDeletingRequest}
              >
                delete request
              </button>
              <button
                type="button"
                className={`${styles.detailActionButton} ${styles.confirmCancelButton}`}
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
    </div>
  )
}

export default JoinRequestsTable
