import type { PendingAccount } from "@/interfaces/models/memberApplication"
import type UnsentMail from "@/interfaces/UnsentMail"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"
import { useEffect, useState } from "react"
import CommentField from "@/components/admin/CommentField"
import { loadComment, saveComment } from "@/components/admin/commentRequests"
import LockAgainButton from "@/components/admin/LockAgainButton"
import ConfirmModal from "@/components/shared/ConfirmModal"
import Modal from "@/components/shared/Modal"
import { resendCreateAccountLink, revokeApproval } from "./actions"
import { unstable_isUnrecognizedActionError } from "next/navigation"
import { staleDeploymentError } from "@/lib/validation/errorMessages"
import { useLockRefusal } from "@/hooks/useLockRefusal"
import {
  REVOKE_EMAIL_INTRO,
  REVOKE_EMAIL_CLOSING,
} from "@/email/RevokeApprovalEmail"
import { greeting } from "@/email/signature"
import LocalDateTime from "@/components/shared/LocalDateTime"

import formStyles from "@/components/form/Form.module.scss"
import adminStyles from "../../admin.module.scss"
import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import pendingAccountStyles from "./PendingAccountsTable.module.scss"

interface Props {
  account: PendingAccount
  updateAccount: (account: PendingAccount) => void
  canRevoke: boolean
  removeAccount: (memberId: number) => void
  onRevoked: (unsentMail?: UnsentMail) => void
  // the edit lock ran out: actions disabled until "lock again" works
  lockLost: boolean
  // another admin holds the record meanwhile: a note instead of the button
  lockTakenByOther: boolean
  // another tab or window of hers has the record: "edit here" for "lock again"
  lockInOtherTab: boolean
  onRelock: () => void
  // changes when the record was reloaded after locking again
  reloadKey: number
  // an unexpected error, shown in the page's flash
  onError: (message: string) => void
}

export default function PendingAccountDetail({
  account,
  updateAccount,
  canRevoke,
  removeAccount,
  onRevoked,
  lockLost,
  lockTakenByOther,
  lockInOtherTab,
  onRelock,
  reloadKey,
  onError,
}: Props) {
  const { email, first_name } = account
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [confirmingResend, setConfirmingResend] = useState(false)
  const [showRevokeModal, setShowRevokeModal] = useState(false)
  const [revokeReason, setRevokeReason] = useState("")
  const [revoking, setRevoking] = useState(false)
  const refuseLock = useLockRefusal()

  // fresh: the table row can be older than the lock. read-only until loaded
  const [freshComment, setFreshComment] = useState<string | null>(null)
  const [commentLoadFailed, setCommentLoadFailed] = useState(false)
  useEffect(() => {
    let current = true
    setFreshComment(null)
    setCommentLoadFailed(false)
    loadComment(account.member_id).then((result) => {
      if (!current) {
        return
      }
      if (result.ok) {
        setFreshComment(result.comment)
      } else {
        setCommentLoadFailed(true)
        onError(result.error)
      }
    })
    return () => {
      current = false
    }
  }, [account.member_id, reloadKey])

  async function handleResendCreateAccountLinkButtonClick() {
    setPending(true)
    try {
      const result = await resendCreateAccountLink(
        account.member_id.toString(),
        email,
        first_name
      )
      if (!result.ok) {
        // the dialog closes and the flash says why
        setConfirmingResend(false)
        setPending(false)
        if (result.lockLost) {
          refuseLock(result.error)
        } else {
          onError(result.error)
        }
        return
      }
      updateAccount({ ...account, account_until: result.account_until })
      setSent(true)
      setConfirmingResend(false)
    } catch (e: unknown) {
      // eslint-disable-next-line no-console
      console.error(e)
      setConfirmingResend(false)
      onError(
        unstable_isUnrecognizedActionError(e)
          ? staleDeploymentError
          : "the link could not be sent"
      )
    }
    setPending(false)
  }

  function closeRevokeModal() {
    if (revoking) {
      return
    }
    setShowRevokeModal(false)
    setRevokeReason("")
  }

  async function handleRevokeConfirm() {
    const trimmed = revokeReason.trim()
    if (!trimmed || revoking) {
      return
    }
    setRevoking(true)
    const result = await revokeApproval(account.member_id.toString(), trimmed)
    setRevoking(false)
    if (result.ok) {
      removeAccount(account.member_id)
      onRevoked(result.unsentMail)
    } else {
      // closes with the flash, the reason stays for the next try
      setShowRevokeModal(false)
      if (result.lockLost) {
        refuseLock(result.error)
      } else {
        onError(result.error)
      }
    }
  }

  return (
    <div
      className={classnames(
        pendingAccountStyles.detailPanel,
        canRevoke && pendingAccountStyles.detailPanelTall
      )}
    >
      {lockLost && (
        <LockAgainButton
          onClick={onRelock}
          takenByOther={lockTakenByOther}
          inOtherTab={lockInOtherTab}
        />
      )}
      <div
        className={classnames(
          styles.detailTopGrid,
          pendingAccountStyles.detailTopGrid
        )}
      >
        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellWeblink
          )}
        >
          <span className={styles.detailLabel}>web link</span>
          <span>
            {account.web_link ? (
              <Link
                href={account.web_link as Route}
                className="clickLink"
                target="_blank"
                rel="noopener noreferrer"
              >
                {account.web_link}
              </Link>
            ) : (
              "-"
            )}
          </span>
        </div>

        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellMemberId
          )}
        >
          <span className={styles.detailLabel}>member id</span>
          <span>{account.member_id}</span>
        </div>

        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellEmail
          )}
        >
          <span className={styles.detailLabel}>email</span>
          {account.email ? (
            <Link
              href={`mailto:${account.email}` as Route}
              className="clickLink"
            >
              {account.email}
            </Link>
          ) : (
            <span>-</span>
          )}
        </div>

        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellWorkfields
          )}
        >
          <span className={styles.detailLabel}>work fields</span>
          <div className={styles.detailWorkfields}>
            {account.workfields?.length
              ? account.workfields.map((field, index, array) => (
                  <span key={field} style={{ whiteSpace: "nowrap" }}>
                    <span>{field}</span>
                    {index < array.length - 1 ? "," : ""}
                  </span>
                ))
              : "-"}
          </div>
        </div>

        <div className={styles.detailTopCellComment}>
          <span className={styles.detailLabel}>comment</span>
          <CommentField
            key={`${reloadKey}-${freshComment !== null}`}
            className={classnames(
              styles.detailTopCommentInput,
              lockLost && styles.lockLost
            )}
            ariaLabel="admin comment"
            comment={freshComment ?? account.comment ?? ""}
            save={(text) => saveComment(account.member_id, text)}
            onSaved={(comment) => updateAccount({ ...account, comment })}
            readOnly={lockLost || freshComment === null}
            onError={onError}
            loadFailed={commentLoadFailed}
          />
        </div>
      </div>

      <div className={styles.detailDivider} />

      <div className={pendingAccountStyles.bottomSection}>
        <div className={pendingAccountStyles.detailTextGrid}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>join motive</span>
            <textarea
              className={classnames(pendingAccountStyles.detailTextArea)}
              rows={3}
              readOnly
              defaultValue={account.join_motive ?? ""}
            />
          </div>

          <div className={styles.detailField}>
            <span
              className={classnames(
                styles.detailLabel,
                !account.special_gender && styles.labelGenderMissing
              )}
            >
              gender details
            </span>
            <textarea
              className={classnames(
                pendingAccountStyles.detailTextArea,
                !account.special_gender && styles.textareaGenderMissing
              )}
              rows={3}
              readOnly
              defaultValue={account.gender_explain ?? ""}
            />
          </div>
        </div>

        <div className={pendingAccountStyles.actionRow}>
          <span>
            <LocalDateTime
              date={account.account_until}
              withTime
              label="account link valid until"
              pastLabel="account link expired"
            />
          </span>
          <div className={pendingAccountStyles.resendButtonColumn}>
            {email && (
              <button
                onClick={() => setConfirmingResend(true)}
                type="button"
                className={classnames(
                  formStyles.submitButton,
                  adminStyles.resendButton,
                  lockLost && styles.lockLost
                )}
                disabled={pending || sent || lockLost}
              >
                {sent
                  ? "create account link sent"
                  : "resend create account link"}
              </button>
            )}
            {canRevoke && (
              <button
                onClick={() => setShowRevokeModal(true)}
                type="button"
                className={classnames(
                  formStyles.submitButton,
                  adminStyles.revokeButton,
                  lockLost && styles.lockLost
                )}
                disabled={lockLost}
              >
                revoke approval
              </button>
            )}
          </div>
        </div>
      </div>

      {confirmingResend && (
        <ConfirmModal
          heading="resend create account link?"
          confirmLabel={pending ? "sending…" : "send a new link"}
          busy={pending}
          onConfirm={handleResendCreateAccountLinkButtonClick}
          onCancel={() => setConfirmingResend(false)}
        >
          this emails the member a new create account link. the previous link
          stops working immediately.
        </ConfirmModal>
      )}

      {showRevokeModal && (
        <Modal onClose={closeRevokeModal} label="revoke approval?">
          <div className={pendingAccountStyles.revokeModal}>
            <h2 className={pendingAccountStyles.revokeHeading}>
              revoke approval?
            </h2>
            <p className={pendingAccountStyles.revokeText}>
              this deletes the approved member and sends the email below. it
              cannot be undone, use it only for genuine errors!
            </p>
            <div className={pendingAccountStyles.revokePreviewLabel}>
              you are required to give a reason in the text area below:
            </div>
            <div className={pendingAccountStyles.revokePreview}>
              <p className={pendingAccountStyles.revokePreviewLine}>
                {greeting(first_name)}
              </p>
              <p className={pendingAccountStyles.revokePreviewLine}>
                {REVOKE_EMAIL_INTRO}
              </p>
              <textarea
                className={pendingAccountStyles.revokeReasonTextarea}
                rows={4}
                value={revokeReason}
                onChange={(e) => setRevokeReason(e.target.value)}
                placeholder="give a reason for revoking the approval"
                aria-label="reason for revoking the approval"
              />
              <p className={pendingAccountStyles.revokePreviewLine}>
                {REVOKE_EMAIL_CLOSING}
              </p>
            </div>
            <div className={pendingAccountStyles.revokeButtons}>
              <button
                type="button"
                className={pendingAccountStyles.revokeConfirmButton}
                onClick={handleRevokeConfirm}
                disabled={revoking || !revokeReason.trim()}
              >
                {revoking ? "revoking…" : "revoke and notify"}
              </button>
              <button
                type="button"
                className={pendingAccountStyles.revokeCancelButton}
                onClick={closeRevokeModal}
                disabled={revoking}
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
