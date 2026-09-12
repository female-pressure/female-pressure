"use client"

import type { MailingListRequest } from "@/interfaces/models/mailingListRequest"

import classnames from "classnames"
import Link from "next/link"
import type { Route } from "next"
import React, { useEffect, useState } from "react"
import PageSizeControl from "@/components/admin/PageSizeControl"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import CopyIcon from "@/components/shared/CopyIcon"
import { formatDate } from "@/lib/timeFormat"
import { useSortedPager } from "@/hooks/useSortedPager"
import { PaginationFooter } from "@/components/admin/PaginationFooter"

import Modal from "@/components/shared/Modal"
import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import pageStyles from "./SubscriptionRequests.module.scss"
import adminStyles from "../../admin.module.scss"

type SortKey =
  | "request"
  | "member_id"
  | "greeting_name"
  | "display_name"
  | "email_address"
  | "done"

interface Props {
  requests: MailingListRequest[]
}

function getSortValue(request: MailingListRequest, key: SortKey) {
  switch (key) {
    case "request":
      return new Date(request.request).getTime()
    case "member_id":
      return request.member_id
    case "display_name":
      return request.display_name
    case "greeting_name":
      return request.greeting_name
    case "email_address":
      return request.email_address
    case "done":
      return request.done ? 1 : 0
    default:
      return ""
  }
}

const SubscriptionRequestsTable = ({ requests }: Props) => {
  const [tableRequests, setTableRequests] = useState(requests)
  const [requestToComplete, setRequestToComplete] =
    useState<MailingListRequest | null>(null)
  const [isCompletingRequest, setIsCompletingRequest] = useState(false)
  const [completeRequestError, setCompleteRequestError] = useState<
    string | null
  >(null)
  const [copiedMemberId, setCopiedMemberId] = useState<number | null>(null)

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
  } = useSortedPager<MailingListRequest, SortKey>(
    tableRequests,
    "request",
    "desc",
    getSortValue
  )

  useEffect(() => {
    setTableRequests(requests)
  }, [requests])

  async function handleCompleteRequest() {
    if (!requestToComplete || isCompletingRequest) {
      return
    }

    setIsCompletingRequest(true)
    setCompleteRequestError(null)
    try {
      const response = await fetch(
        `/api/admin/mailing-list-requests/${requestToComplete.member_id}/complete`,
        { method: "POST" }
      )

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string
        } | null
        setCompleteRequestError(
          payload?.error ?? "could not complete mailing list request"
        )
        return
      }

      setTableRequests((previous) =>
        previous.filter(
          (request) => request.member_id !== requestToComplete.member_id
        )
      )
      setRequestToComplete(null)
    } finally {
      setIsCompletingRequest(false)
    }
  }

  function openCompleteConfirmation(request: MailingListRequest) {
    setCompleteRequestError(null)
    setRequestToComplete(request)
  }

  function closeCompleteModal() {
    if (isCompletingRequest) {
      return
    }
    setRequestToComplete(null)
    setCompleteRequestError(null)
  }

  async function handleCopyEmail(email: string, memberId: number) {
    await navigator.clipboard.writeText(email)
    setCopiedMemberId(memberId)
    setTimeout(() => setCopiedMemberId(null), 250)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.controlsRow}>
        {requests.length > 0 && (
          <span className={styles.countLabel}>
            {requests.length}{" "}
            {requests.length === 1 ? "new subscription" : "new subscriptions"}
          </span>
        )}
        <PageSizeControl
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
          className={styles.controlsRowEnd}
        />
      </div>

      <div className={styles.tableContainer}>
        <div
          className={classnames(styles.tableHeader, pageStyles.newTableHeader)}
        >
          {(
            [
              { key: "request", label: "date requested", sortable: true },
              { key: "member_id", label: "member id", sortable: false },
              { key: "display_name", label: "display name", sortable: true },
              { key: "greeting_name", label: "greeting name", sortable: false },
              { key: "email_address", label: "email address", sortable: false },
              { key: "done", label: "done", sortable: false },
            ] as { key: SortKey; label: string; sortable: boolean }[]
          ).map(({ key, label, sortable }) => (
            <div
              key={key}
              className={classnames(
                styles.tableCell,
                sortable && styles.headerCellWithSort,
                !sortable && styles.tableCellCenter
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
          {pagedRequests.length === 0 && (
            <div className={styles.emptyState}>no pending requests</div>
          )}
          {pagedRequests.map((request) => (
            <div
              className={classnames(styles.tableRow, pageStyles.newTableRow)}
              key={`${request.member_id}-${request.request}`}
            >
              <div className={styles.tableCell}>
                {formatDate(request.request)}
              </div>
              <div className={styles.tableCell}>{request.member_id}</div>
              <div className={styles.tableCell}>
                <Link
                  href={`/p/${request.profile_slug}` as Route}
                  className="clickLink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {request.display_name}
                </Link>
              </div>
              <div className={styles.tableCell}>{request.greeting_name}</div>
              <div className={styles.tableCell}>
                <span className={pageStyles.emailCellContent}>
                  <button
                    type="button"
                    className={pageStyles.copyEmailButton}
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      void handleCopyEmail(
                        request.email_address,
                        request.member_id
                      )
                    }}
                    aria-label="copy email address"
                  >
                    <CopyIcon
                      copied={copiedMemberId === request.member_id}
                      alt="copy email"
                    />
                  </button>
                  <span className={pageStyles.emailText}>
                    {request.email_address}
                  </span>
                </span>
              </div>
              <div className={`${styles.tableCell} ${styles.tableCellCenter}`}>
                <div className={adminStyles.adminCheckboxWrapper}>
                  <input
                    type="checkbox"
                    checked={
                      !!request.done ||
                      requestToComplete?.member_id === request.member_id
                    }
                    onChange={() => {}}
                    className={classnames({
                      [adminStyles.adminCheckboxPending]:
                        requestToComplete?.member_id === request.member_id,
                    })}
                    aria-label="mark mailing list request as done"
                    onClick={(event) => {
                      event.stopPropagation()
                      openCompleteConfirmation(request)
                    }}
                  />
                </div>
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
        onShowAll={() => {
          setCurrentPage(0)
          handlePageSizeChange("all")
        }}
      />

      {requestToComplete && (
        <Modal onClose={closeCompleteModal} label="subscription done?">
          <div className={styles.confirmDeleteModal}>
            <h2 className={styles.confirmDeleteHeading}>subscription done?</h2>
            <p className={styles.confirmDeleteText}>
              this will move the request to completed subscriptions.
            </p>
            {completeRequestError && (
              <p className={styles.confirmDeleteError}>
                {completeRequestError}
              </p>
            )}
            <div className={styles.confirmDeleteButtons}>
              <button
                type="button"
                className={classnames(
                  styles.detailActionButton,
                  styles.confirmDeleteButton
                )}
                onClick={handleCompleteRequest}
                disabled={isCompletingRequest}
              >
                mark as done
              </button>
              <button
                type="button"
                className={classnames(
                  styles.detailActionButton,
                  styles.confirmCancelButton
                )}
                onClick={closeCompleteModal}
                disabled={isCompletingRequest}
              >
                cancel
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default SubscriptionRequestsTable
