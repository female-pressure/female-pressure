import type { DeletedProfile } from "@/interfaces/models/deletedProfile"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import deletedProfilesStyles from "./DeletedProfilesTable.module.scss"

interface Props {
  profile: DeletedProfile
}

export default function DeletedProfileDetail({ profile }: Props) {
  const webLink = profile.web_link?.trim() || null
  const deletedBy =
    profile.admin_id === null
      ? "member"
      : (profile.deleted_by_name ?? `id ${profile.admin_id}`)

  return (
    <div className={deletedProfilesStyles.detailPanel}>
      <div className={deletedProfilesStyles.detailRow}>
        <div
          className={classnames(
            styles.detailField,
            deletedProfilesStyles.motiveField
          )}
        >
          <span className={styles.detailLabel}>web link</span>
          {webLink ? (
            <Link
              href={webLink as Route}
              className={classnames(
                "clickLink",
                deletedProfilesStyles.detailLink
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              {webLink}
            </Link>
          ) : (
            <span>-</span>
          )}
        </div>

        <div
          className={classnames(
            styles.detailField,
            deletedProfilesStyles.commentField
          )}
        >
          <span className={styles.detailLabel}>deleted by</span>
          <span>{deletedBy}</span>
        </div>
      </div>

      <div className={styles.detailDivider} />

      <div className={deletedProfilesStyles.detailRow}>
        <div
          className={classnames(
            styles.detailField,
            deletedProfilesStyles.motiveField
          )}
        >
          <span className={styles.detailLabel}>leave motive</span>
          <textarea
            className={classnames(deletedProfilesStyles.detailTextArea)}
            rows={3}
            readOnly
            defaultValue={profile.leave_motive ?? ""}
          />
        </div>

        <div
          className={classnames(
            styles.detailField,
            deletedProfilesStyles.commentField
          )}
        >
          <span className={styles.detailLabel}>comment</span>
          <textarea
            className={classnames(deletedProfilesStyles.detailTextArea)}
            rows={3}
            readOnly
            defaultValue={profile.comment ?? ""}
          />
        </div>
      </div>
    </div>
  )
}
