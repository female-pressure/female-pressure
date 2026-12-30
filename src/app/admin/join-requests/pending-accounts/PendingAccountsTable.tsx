"use client"

import type { PendingAccount } from "@/interfaces/models/memberApplication"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import PageSizeControl from "@/components/admin/PageSizeControl"
import TableTooltip from "@/components/admin/TableTooltip"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import MaskedIcon from "@/components/shared/MaskedIcon"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import LocalDateTime from "@/components/shared/LocalDateTime"
import { useSortedPager } from "@/hooks/useSortedPager"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useEditLock } from "@/hooks/useEditLock"
import { LockRefusalProvider } from "@/hooks/useLockRefusal"
import { useClickOutside } from "@/hooks/useClickOutside"
import {
  lockCheckFailedError,
  withReference,
  recordLockedError,
  lockExpiredMessage,
  lockInOtherTabNote,
  lockNotHeldError,
  pendingAccountGoneError,
  sessionEndedError,
} from "@/lib/validation/errorMessages"

import formStyles from "@/components/form/Form.module.scss"
import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import pendingAccountStyles from "./PendingAccountsTable.module.scss"
import PendingAccountDetail from "./PendingAccountDetail"
import commentIcon from "../../../../../public/symbols/commentIcon.svg"

type SortKey =
  | "created"
  | "full_name"
  | "artist_name"
  | "special_gender"
  | "approved"
  | "approved_by"

interface Props {
  accounts: PendingAccount[]
  canRevoke: boolean
  // the logged-in admin, from the page, so server and browser agree on whose
  // locks are someone else's
  adminMemberId: string | null
}

function getFullName(account: PendingAccount) {
  return (
    [account.first_name, account.last_name]
      .filter((name) => !!name)
      .join(" ") || "-"
  )
}

function getSortValue(account: PendingAccount, key: SortKey | "comment") {
  switch (key) {
    case "created":
      return new Date(account.created).getTime()
    case "full_name":
      return getFullName(account)
    case "artist_name":
      return account.artist_name ?? ""
    case "special_gender":
      return account.special_gender ? 1 : 0
    case "approved":
      return account.approved ? new Date(account.approved).getTime() : 0
    case "approved_by":
      return account.approved_by ?? ""
    case "comment":
      return account.comment ? 0 : 1
    default:
      return ""
  }
}

const PendingAccountsTable = (props: Props) => {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [accounts, setAccounts] = useState<PendingAccount[]>(props.accounts)
  // bumped when the open account is reloaded after locking it again, so its
  // comment field loads the stored comment afresh
  const [reloadKey, setReloadKey] = useState(0)
  // after a lost lock changed hands or was regained: check that the open
  // account is still in the next page data
  const checkOpenAccountRef = useRef(false)
  const selectedRowGroupRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()
  useRefreshWhenVisible(() => router.refresh())
  // only another admin's lock greys a row. the id comes from the page: during
  // the server render useSession() is empty, which greyed your own row too
  const isLockedByOther = (account: PendingAccount) =>
    !!account.locked_by && String(account.locked_by_id) !== props.adminMemberId
  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems: pagedAccounts,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<PendingAccount, SortKey | "comment">(
    accounts,
    "approved",
    "desc",
    getSortValue
  )

  const commentActive = sortKey === "comment"
  const handleCommentSort = () => {
    if (!commentActive) {
      toggleSort("comment")
    }
  }

  const updateSelectedAccount = (account: PendingAccount) =>
    setAccounts((xs) =>
      xs.map((x) => (x.member_id === selectedId ? account : x))
    )

  const {
    flash,
    clearFlash,
    deleteSuccess,
    showError,
    showWarning,
    showUnsentMail,
  } = useFlash()

  const removeAccount = (memberId: number) => {
    setAccounts((xs) => xs.filter((x) => x.member_id !== memberId))
    setSelectedId(null)
  }

  // follows the page data, so router.refresh() brings in the current locks
  useEffect(() => {
    setAccounts(props.accounts)
    if (!checkOpenAccountRef.current) {
      return
    }
    checkOpenAccountRef.current = false
    // the account may have been created or the approval revoked meanwhile
    if (
      selectedId !== null &&
      !props.accounts.some((account) => account.member_id === selectedId)
    ) {
      setSelectedId(null)
      showError(pendingAccountGoneError)
    }
  }, [props.accounts])

  const refreshWithOpenAccount = () => {
    checkOpenAccountRef.current = true
    router.refresh()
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
    onClosedAndReleased: () => router.refresh(),
    onLockExpired: () => showWarning(lockExpiredMessage, 0),
    onTakenOver: () => showWarning(lockInOtherTabNote, 0),
    onRelocked: () => {
      setReloadKey((key) => key + 1)
      refreshWithOpenAccount()
    },
    // the red bar replaces the button; the yellow warning would contradict it
    onLockTaken: () => {
      if (
        flash?.message === lockExpiredMessage ||
        flash?.message === lockInOtherTabNote
      ) {
        clearFlash()
      }
      refreshWithOpenAccount()
    },
    onLockFree: refreshWithOpenAccount,
  })

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages, setCurrentPage])

  useClickOutside(
    [selectedRowGroupRef],
    [() => setSelectedId(null)],
    [selectedId !== null]
  )

  const handleRowSelect = async (memberId: number) => {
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
      // say why nothing opens and refresh it to show who holds the lock
      showError(recordLockedError)
      router.refresh()
      return
    }
    // and the other way round: a lock the table still shows has been released
    // since it loaded, so the row stops looking locked
    setAccounts((xs) =>
      xs.map((x) =>
        x.member_id === memberId && isLockedByOther(x)
          ? { ...x, locked_by: null, locked_by_id: null }
          : x
      )
    )
    setSelectedId(memberId)
  }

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
          selectedId !== null &&
            (props.canRevoke
              ? pendingAccountStyles.wrapperDetailOpenTall
              : pendingAccountStyles.wrapperDetailOpen),
          lockLost && pendingAccountStyles.wrapperLockLost
        )}
      >
        <PageSizeControl
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
        />

        <div className={styles.tableContainer}>
          <div className={pendingAccountStyles.tableHeader}>
            {(
              [
                { key: "created", label: "date created", sortable: true },
                { key: "full_name", label: "name", sortable: false },
                { key: "artist_name", label: "artist name", sortable: true },
                { key: "special_gender", label: "gender", sortable: false },
                { key: "comment", label: "comment", sortable: false },
                { key: "approved", label: "approval date", sortable: true },
                { key: "approved_by", label: "approved by", sortable: true },
                { key: "locked_by", label: "locked by", sortable: false },
              ] as {
                key: SortKey | "comment" | "locked_by"
                label: string
                sortable?: boolean
              }[]
            ).map(({ key, label, sortable }) => (
              <div
                key={key}
                className={classnames(
                  styles.tableCell,
                  key === "comment"
                    ? styles.headerIconCell
                    : styles.headerCellWithSort
                )}
              >
                {key === "comment" ? (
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
                ) : sortable ? (
                  <>
                    <span className={styles.headerLabel}>{label}</span>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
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
            {pagedAccounts.length === 0 && (
              <div className={styles.emptyState}>no pending accounts</div>
            )}
            {pagedAccounts.map((account) => {
              const fullName = getFullName(account)
              const artistName = account.artist_name ?? "-"
              const hasComment = !!(account.comment ?? "")
              const isSelected = account.member_id === selectedId

              return (
                <div
                  className={classnames(
                    styles.rowGroup,
                    isSelected && styles.rowGroupSelected
                  )}
                  key={account.member_id}
                  ref={isSelected ? selectedRowGroupRef : undefined}
                >
                  <div
                    className={classnames(
                      isSelected
                        ? pendingAccountStyles.tableRowSelected
                        : pendingAccountStyles.tableRow,
                      isLockedByOther(account) && [
                        styles.tableRowLocked,
                        pendingAccountStyles.tableRowLocked,
                      ]
                    )}
                    onClick={() => void handleRowSelect(account.member_id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        void handleRowSelect(account.member_id)
                      }
                    }}
                  >
                    <div className={styles.tableCell}>
                      <LocalDateTime date={account.created} />
                    </div>
                    <div className={styles.tableCell}>
                      <TableTooltip text={fullName} truncated>
                        {fullName}
                      </TableTooltip>
                    </div>
                    <div className={styles.tableCell}>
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
                          !account.special_gender && styles.checkboxMissing
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={!!account.special_gender}
                          readOnly
                          aria-label="gender yes or no"
                          onClick={(event) => event.preventDefault()}
                          onKeyDown={(event) => {
                            if (event.key === " " || event.key === "Enter") {
                              event.preventDefault()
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
                        <TableTooltip text={account.comment ?? ""} verbatim>
                          <Image
                            src={commentIcon}
                            alt="has comment"
                            width={22}
                            height={22}
                            className={pendingAccountStyles.commentIcon}
                          />
                        </TableTooltip>
                      ) : null}
                    </div>
                    <div className={styles.tableCell}>
                      <LocalDateTime date={account.approved} />
                    </div>
                    <div className={styles.tableCell}>
                      {account.approved_by ?? "-"}
                    </div>
                    <div className={styles.tableCell}>
                      {account.locked_by && (
                        <TableTooltip text={account.locked_by} truncated>
                          {account.locked_by}
                        </TableTooltip>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <PendingAccountDetail
                      account={account}
                      updateAccount={updateSelectedAccount}
                      canRevoke={props.canRevoke}
                      removeAccount={removeAccount}
                      onRevoked={(unsentMail) =>
                        unsentMail
                          ? showUnsentMail("approval revoked", unsentMail)
                          : deleteSuccess("approval revoked")
                      }
                      lockLost={lockLost}
                      lockTakenByOther={lockTakenByOther}
                      lockInOtherTab={lockInOtherTab}
                      onRelock={relock}
                      reloadKey={reloadKey}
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

        <Flash flash={flash} onClear={clearFlash} />
      </div>
    </LockRefusalProvider>
  )
}

export default PendingAccountsTable
