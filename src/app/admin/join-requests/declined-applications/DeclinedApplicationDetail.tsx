import type { DeclinedApplication } from "@/interfaces/models/declinedApplication"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"
import CopyIcon from "@/components/shared/CopyIcon"

import styles from "../pending-join-requests/JoinRequestsTable.module.scss"
import declinedStyles from "./DeclinedApplicationsTable.module.scss"

// decline types are recorded from this deploy on
const DECLINE_TYPES_SINCE = new Date("2026-12-09T00:00:00+01:00")

interface Props {
  application: DeclinedApplication
}

export default function DeclinedApplicationDetail({ application }: Props) {
  const webLink = application.web_link?.trim() || null
  const declinedBy =
    application.declined_by_name ?? `id ${application.admin_id}`

  return (
    <div className={declinedStyles.detailPanel}>
      <div className={declinedStyles.detailRow}>
        <div className={classnames(styles.detailField, declinedStyles.wide)}>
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
        <div className={classnames(styles.detailField, declinedStyles.wide)}>
          <span className={styles.detailLabel}>web link</span>
          {webLink ? (
            <Link
              href={webLink as Route}
              className={classnames("clickLink", declinedStyles.detailLink)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {webLink}
            </Link>
          ) : (
            <span>-</span>
          )}
        </div>
        <div className={classnames(styles.detailField, declinedStyles.narrow)}>
          <span className={styles.detailLabel}>member id</span>
          <span>{application.member_id}</span>
        </div>
      </div>

      <div className={declinedStyles.detailRow}>
        <div className={classnames(styles.detailField, declinedStyles.wide)}>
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
        <div className={classnames(styles.detailField, declinedStyles.wide)}>
          <span className={styles.detailLabel}>declined by</span>
          <span>{declinedBy}</span>
          {application.decline_type === null &&
            new Date(application.ts) < DECLINE_TYPES_SINCE && (
              <span className={declinedStyles.note}>
                declined or deleted before decline types were recorded
              </span>
            )}
        </div>
        <div
          className={classnames(styles.detailField, declinedStyles.narrow)}
        />
      </div>

      <div className={styles.detailDivider} />

      <div className={declinedStyles.detailRow}>
        <div className={classnames(styles.detailField, declinedStyles.half)}>
          <span className={styles.detailLabel}>join motive</span>
          <textarea
            className={declinedStyles.detailTextArea}
            rows={3}
            readOnly
            defaultValue={application.join_motive ?? ""}
          />
        </div>
        <div className={classnames(styles.detailField, declinedStyles.half)}>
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
              declinedStyles.detailTextArea,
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
