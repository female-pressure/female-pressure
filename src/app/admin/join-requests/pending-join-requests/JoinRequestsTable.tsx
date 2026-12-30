"use client"

import type { JoinRequest } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import PageSizeControl from "@/components/admin/PageSizeControl"
import TableTooltip from "@/components/admin/TableTooltip"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import MaskedIcon from "@/components/shared/MaskedIcon"
import JoinRequestDetail from "./JoinRequestDetail"
import { formatDate } from "@/lib/timeFormat"
import { useSortedPager } from "@/hooks/useSortedPager"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import type UnsentMail from "@/interfaces/UnsentMail"
import { useEditLock } from "@/hooks/useEditLock"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import { LockRefusalProvider } from "@/hooks/useLockRefusal"
import { useClickOutside } from "@/hooks/useClickOutside"
import {
  joinRequestGoneError,
  lockCheckFailedError,
  withReference,
  recordLockedError,
  lockExpiredMessage,
  lockInOtherTabNote,
  lockNotHeldError,
  sessionEndedError,
} from "@/lib/validation/errorMessages"

import styles from "./JoinRequestsTable.module.scss"
import formStyles from "@/components/form/Form.module.scss"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey = "created" | "artist_name" | "special_gender"

interface Props {
  requests: JoinRequest[]
  linkValidity: string
  variant?: "complete" | "incomplete"
  // the logged-in admin, from the page, so server and browser agree on whose
  // locks are someone else's
  adminMemberId: string | null
}

function getSortValue(request: JoinRequest, key: SortKey | "comment") {
  switch (key) {
    case "created":
      return new Date(request.created).getTime()
    case "artist_name":
      return request.artist_name ?? ""
    case "special_gender":
      return request.special_gender ? 1 : 0
    case "comment":
      return request.comment ? 0 : 1
    default:
      return ""
  }
}

const preventToggle = (event: React.SyntheticEvent) => event.preventDefault()

const JoinRequestsTable = ({
  requests,
  linkValidity,
  variant = "complete",
  adminMemberId,
}: Props) => {
  const [tableRequests, setTableRequests] = useState(requests)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [selectedDeclineIsDuplicate, setSelectedDeclineIsDuplicate] =
    useState(false)
  const [requestToDelete, setRequestToDelete] = useState<JoinRequest | null>(
    null
  )
  const [isDeletingRequest, setIsDeletingRequest] = useState(false)
  // bumped when the open request is reloaded after locking it again, so its
  // comment field loads the stored comment afresh
  const [reloadKey, setReloadKey] = useState(0)
  // the values a refused action named, marked in the open request
  const [refusedFields, setRefusedFields] = useState<string[]>([])
  useEffect(() => {
    setRefusedFields([])
  }, [selectedId])
  const {
    flash,
    clearFlash,
    deleteSuccess,
    showError,
    showWarning,
    showUnsentMail,
  } = useFlash()
  useRefreshWhenVisible(() => void reloadRequests())
  // only another admin's lock greys a row. the id comes from the page: during
  // the server render useSession() is empty, which greyed your own row too
  const isLockedByOther = (request: JoinRequest) =>
    !!request.locked_by && String(request.locked_by_id) !== adminMemberId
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
  } = useSortedPager<JoinRequest, SortKey | "comment">(
    tableRequests,
    "created",
    "asc",
    getSortValue
  )

  const commentActive = sortKey === "comment"
  const handleCommentSort = () => {
    if (!commentActive) {
      toggleSort("comment")
    }
  }

  // reloads the list; false when the open request has left it (approved,
  // declined or deleted by another admin), after closing the panel with a message
  const reloadWithOpenRequest = async () => {
    const reloaded = await reloadRequests()
    if (reloaded && !reloaded.some((r) => r.member_id === selectedId)) {
      setSelectedId(null)
      showError(joinRequestGoneError)
      return false
    }
    return true
  }

  const {
    lockLost,
    lockTakenByOther,
    lockInOtherTab,
    relock,
    markLost: markLockLost,
  } = useEditLock(selectedId, {
    onLockedByOther: () => {
      setSelectedId(null)
      showError(recordLockedError)
    },
    onError: showError,
    onClosedAndReleased: () => void reloadRequests(),
    onLockExpired: () => showWarning(lockExpiredMessage, 0),
    onTakenOver: () => showWarning(lockInOtherTabNote, 0),
    onRelocked: async () => {
      if (await reloadWithOpenRequest()) {
        setReloadKey((key) => key + 1)
      }
    },
    // the red bar replaces the button; the yellow warning would contradict it
    onLockTaken: () => {
      if (
        flash?.message === lockExpiredMessage ||
        flash?.message === lockInOtherTabNote
      ) {
        clearFlash()
      }
      void reloadWithOpenRequest()
    },
    onLockFree: () => void reloadWithOpenRequest(),
  })

  useEffect(() => {
    setTableRequests(requests)
  }, [requests])

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  useClickOutside(
    [selectedRowGroupRef],
    [() => setSelectedId(null)],
    [selectedId !== null && requestToDelete === null]
  )

  async function handleRowSelect(memberId: number) {
    if (selectedId === memberId) {
      setSelectedId(null)
      return
    }
    let response: Response
    try {
      response = await fetch(`/api/admin/member/${memberId}/lock`)
    } catch {
      showError(lockCheckFailedError)
      return
    }
    if (!response.ok) {
      if (response.status === 401) {
        showError(sessionEndedError)
        return
      }
      showError(
        withReference(
          lockCheckFailedError,
          await response.json().catch(() => null)
        )
      )
      return
    }
    const { result } = await response.json()
    if (result) {
      // the table may have loaded before the other admin opened the record, so
      // say why nothing opens and reload it to show who holds the lock
      showError(recordLockedError)
      await reloadRequests()
      return
    }
    // and the other way round: a lock the table still shows has been released
    // since it loaded, so the row stops looking locked
    setTableRequests((previous) =>
      previous.map((request) =>
        request.member_id === memberId && isLockedByOther(request)
          ? { ...request, locked_by: null, locked_by_id: null }
          : request
      )
    )
    const request = tableRequests.find((r) => r.member_id === memberId)
    setSelectedDeclineIsDuplicate(
      (request?.possible_duplicates?.length ?? 0) > 0
    )
    setSelectedId(memberId)
  }

  async function handleDeleteJoinRequest() {
    if (!requestToDelete || isDeletingRequest) {
      return
    }

    setIsDeletingRequest(true)
    try {
      const response = await fetch(
        `/api/admin/join-requests/${requestToDelete.member_id}`,
        { method: "DELETE" }
      )

      if (!response.ok) {
        const payload = await response.json()
        setRequestToDelete(null)
        // the panel offers "lock again" then
        if (response.status === 423) {
          markLockLost()
          showLockRefusal(payload?.error ?? "could not delete join request")
          return
        }
        showError(payload?.error ?? "could not delete join request")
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
      deleteSuccess("join request deleted")
    } catch {
      // no connection
      setRequestToDelete(null)
      showError("could not delete join request")
    } finally {
      setIsDeletingRequest(false)
    }
  }

  // the reloaded list, or null when it could not be loaded
  async function reloadRequests(): Promise<JoinRequest[] | null> {
    let result
    try {
      const response = await fetch("/api/admin/join-requests/", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })
      if (!response.ok) {
        return null
      }
      result = await response.json()
    } catch {
      // no connection: the list stays as it is
      return null
    }
    const activeFilter =
      variant === "incomplete"
        ? (request: JoinRequest) =>
            request.email_verified === null || request.email_verified === ""
        : (request: JoinRequest) => !!request.email
    const reloaded: JoinRequest[] = result.requests
      .filter(activeFilter)
      .map((request: JoinRequest) => ({
        ...request,
        created: new Date(request.created),
      }))
    setTableRequests(reloaded)
    return reloaded
  }

  // a refused approve or decline says why; a lost lock also makes the panel
  // read-only
  async function showActionFailure(response: Response, fallback: string) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string
      fields?: string[]
    } | null
    setRefusedFields(payload?.fields ?? [])
    if (response.status === 423) {
      markLockLost()
      showLockRefusal(payload?.error ?? fallback)
      return
    }
    showError(payload?.error ?? fallback)
  }

  async function approveRequest(
    { member_id }: JoinRequest,
    { intro, outro }: { intro: string; outro: string }
  ) {
    let response: Response
    try {
      response = await fetch(`/api/admin/join-requests/${member_id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intro, outro }),
      })
    } catch {
      // no connection
      showError("join request could not be approved")
      return
    }
    if (!response.ok) {
      await showActionFailure(response, "join request could not be approved")
      return
    }
    const result = (await response.json().catch(() => null)) as {
      emailFailed?: boolean
    } | null
    setSelectedId(null)
    if (result?.emailFailed) {
      showWarning(
        "join request approved, but the email could not be sent. please resend the link in pending accounts",
        0
      )
    }
  }

  async function declineRequest(
    { member_id }: JoinRequest,
    payload:
      | { message: string }
      | { intro: string; outro: string; duplicateOf?: number }
  ) {
    let response: Response
    try {
      response = await fetch(`/api/admin/join-requests/${member_id}/decline`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    } catch {
      // no connection
      showError("join request could not be declined")
      return
    }
    if (!response.ok) {
      await showActionFailure(response, "join request could not be declined")
      return
    }
    const result = (await response.json().catch(() => null)) as {
      unsentMail?: UnsentMail
    } | null
    setTableRequests((previous) =>
      previous.filter((request) => request.member_id !== member_id)
    )
    setSelectedId(null)
    if (result?.unsentMail) {
      showUnsentMail("join request declined", result.unsentMail)
    }
  }

  function deleteRequest(request: JoinRequest) {
    setRequestToDelete(request)
  }

  const selectedHasWarning =
    (tableRequests.find((request) => request.member_id === selectedId)
      ?.possible_duplicates?.length ?? 0) > 0

  // yellow while "lock again" is possible, red while another admin holds it
  const showLockRefusal = (message: string) =>
    message === lockNotHeldError ? showWarning(message, 0) : showError(message)

  // a write refused for the lock, reported from inside the panel
  const refuseLock = (message: string) => {
    markLockLost()
    showLockRefusal(message)
  }

  return (
    <LockRefusalProvider value={refuseLock}>
      <div
        className={classnames(
          styles.wrapper,
          selectedId !== null && styles.wrapperDetailOpen,
          selectedId !== null && selectedHasWarning && styles.wrapperWarning,
          selectedId !== null &&
            selectedDeclineIsDuplicate &&
            styles.wrapperDupTemplate,
          lockLost && styles.wrapperLockLost
        )}
      >
        <PageSizeControl
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
        />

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
                {
                  key: "comment",
                  label: "comment",
                  sortable: false,
                  icon: true,
                },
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
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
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
              const hasComment = !!(request.comment ?? "")
              const fullName =
                [request.first_name, request.last_name]
                  .filter((name): name is string => Boolean(name))
                  .join(" ") || "-"
              const artistName = request.artist_name ?? "-"
              const dups = request.possible_duplicates ?? []
              const nameMatched = dups.some((d) =>
                d.matched_on.includes("name")
              )
              const artistMatched = dups.some((d) =>
                d.matched_on.includes("artist name")
              )
              const dupTitle =
                dups.length > 0
                  ? `possible existing member${dups.length > 1 ? "s" : ""}, check before approving`
                  : undefined
              // flag every column that matched, falling back to the name cell
              // when the match came from elsewhere, so no flagged row is unmarked
              const nameFlag =
                nameMatched || (dups.length > 0 && !artistMatched)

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
                      isLockedByOther(request) && styles.tableRowLocked
                    )}
                    onClick={async () =>
                      await handleRowSelect(request.member_id)
                    }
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
                    <div
                      className={classnames(styles.tableCell, styles.dupCell)}
                    >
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
                      <TableTooltip text={fullName} truncated>
                        {fullName}
                      </TableTooltip>
                    </div>
                    <div
                      className={classnames(styles.tableCell, styles.dupCell)}
                    >
                      {artistMatched && (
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
                        <TableTooltip text={request.comment ?? ""} verbatim>
                          <Image
                            src={commentIcon}
                            alt="has comment"
                            width={22}
                            height={22}
                            className={styles.commentIndicator}
                          />
                        </TableTooltip>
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
                      approveRequest={approveRequest}
                      declineRequest={declineRequest}
                      onDeclineTemplateChange={setSelectedDeclineIsDuplicate}
                      lockLost={lockLost}
                      lockTakenByOther={lockTakenByOther}
                      lockInOtherTab={lockInOtherTab}
                      onRelock={relock}
                      reloadKey={reloadKey}
                      webLinkRefused={refusedFields.includes("webLink")}
                      onCommentSaved={(comment) =>
                        setTableRequests((rows) =>
                          rows.map((row) =>
                            row.member_id === request.member_id
                              ? { ...row, comment }
                              : row
                          )
                        )
                      }
                      onError={showError}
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
          <ConfirmModal
            heading="delete join request?"
            confirmLabel={isDeletingRequest ? "deleting…" : "delete request"}
            busy={isDeletingRequest}
            onConfirm={handleDeleteJoinRequest}
            onCancel={() => setRequestToDelete(null)}
          >
            this will permanently remove the pending join request
          </ConfirmModal>
        )}

        <Flash flash={flash} onClear={clearFlash} />
      </div>
    </LockRefusalProvider>
  )
}

export default JoinRequestsTable
