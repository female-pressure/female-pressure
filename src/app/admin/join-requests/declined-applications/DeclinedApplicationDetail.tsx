import type { DeclinedApplication } from "@/interfaces/models/declinedApplication"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"
import CopyIcon from "@/components/shared/CopyIcon"

import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import pendingAccountStyles from "../pending-accounts/PendingAccountsTable.module.scss"
import declinedStyles from "./DeclinedApplicationsTable.module.scss"

interface Props {
  application: DeclinedApplication
}

export default function DeclinedApplicationDetail({ application }: Props) {
  const webLink = application.web_link?.trim() || null
  const declinedBy =
    application.declined_by_name ?? `id ${application.admin_id}`

  return (
    <div className={declinedStyles.detailPanel}>
      <div
        className={classnames(
          styles.detailTopGrid,
          pendingAccountStyles.detailTopGrid,
          declinedStyles.detailTopGrid
        )}
      >
        <div className={styles.detailTopItem}>
          <span className={styles.detailLabel}>web link</span>
          {webLink ? (
            <Link
              href={webLink as Route}
              className="clickLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              {webLink}
            </Link>
          ) : (
            <span>-</span>
          )}
        </div>
        <div className={styles.detailTopItem}>
          <span className={styles.detailLabel}>email</span>
          {application.email ? (
            <span className={declinedStyles.emailCellContent}>
              <CopyIcon
                text={application.email}
                alt="copy email address"
                className={declinedStyles.copyEmailButton}
              />
              <span className={declinedStyles.emailText}>
                {application.email}
              </span>
            </span>
          ) : (
            <span>-</span>
          )}
        </div>
        <div className={styles.detailTopItem}>
          <span className={styles.detailLabel}>work fields</span>
          <div className={styles.detailWorkfields}>
            {application.workfields?.length
              ? application.workfields.map((field, index, array) => (
                  <span key={field} style={{ whiteSpace: "nowrap" }}>
                    <span>{field}</span>
                    {index < array.length - 1 ? "," : ""}
                  </span>
                ))
              : "-"}
          </div>
        </div>
        <div className={styles.detailTopItem}>
          <span className={styles.detailLabel}>
            {application.decline_type ? "declined by" : "deleted by"}
          </span>
          <span>{declinedBy}</span>
        </div>
        <div className={styles.detailTopCellComment}>
          <span className={styles.detailLabel}>comment</span>
          <textarea
            className={classnames(
              declinedStyles.commentTextArea,
              styles.detailTopCommentInput
            )}
            rows={4}
            readOnly
            defaultValue={application.comment ?? ""}
          />
        </div>
      </div>

      <div className={styles.detailDivider} />

      <div className={pendingAccountStyles.detailTextGrid}>
        <div className={styles.detailField}>
          <span className={styles.detailLabel}>join motive</span>
          <textarea
            className={pendingAccountStyles.detailTextArea}
            rows={3}
            readOnly
            defaultValue={application.join_motive ?? ""}
          />
        </div>
        <div className={styles.detailField}>
          <span
            className={classnames(
              styles.detailLabel,
              !application.special_gender && styles.labelGenderMissing
            )}
          >
            gender details
          </span>
          <textarea
            className={classnames(
              pendingAccountStyles.detailTextArea,
              !application.special_gender && styles.textareaGenderMissing
            )}
            rows={3}
            readOnly
            defaultValue={application.gender_explain ?? ""}
          />
        </div>
      </div>
    </div>
  )
}
