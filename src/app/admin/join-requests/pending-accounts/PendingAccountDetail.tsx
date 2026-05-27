import type { PendingAccount } from "@/interfaces/models/memberApplication"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"
import CommentField from "@/components/admin/CommentField"

import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import pendingAccountStyles from "./PendingAccountsTable.module.scss"

interface Props {
  account: PendingAccount
}

export default function PendingAccountDetail({ account }: Props) {
  return (
    <div
      className={classnames(
        styles.detailPanel,
        pendingAccountStyles.detailPanel
      )}
    >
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
            <span>-</span>
          )}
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
            className={styles.detailTopCommentInput}
            ariaLabel="admin comment"
            defaultValue={account.comment ?? ""}
            memberId={account.member_id}
          />
        </div>
      </div>

      <div className={styles.detailDivider} />

      <div className={pendingAccountStyles.bottomSection}>
        <div className={pendingAccountStyles.detailTextGrid}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>join motive</span>
            <textarea
              className={classnames(
                styles.detailTextarea,
                pendingAccountStyles.detailTextArea
              )}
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
                styles.detailTextarea,
                pendingAccountStyles.detailTextArea,
                !account.special_gender && styles.textareaGenderMissing
              )}
              rows={3}
              readOnly
              defaultValue={account.gender_explain ?? ""}
            />
          </div>
        </div>

        <div className={pendingAccountStyles.resendButtonColumn}>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              pendingAccountStyles.resendButton
            )}
          >
            resend create account link
          </button>
        </div>
      </div>
    </div>
  )
}
