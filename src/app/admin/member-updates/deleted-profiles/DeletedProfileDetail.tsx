import type { DeletedProfile } from "@/interfaces/models/deletedProfile"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"

import styles from "../../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import deletedProfilesStyles from "./DeletedProfilesTable.module.scss"

interface Props {
  profile: DeletedProfile
}

function getWebLinks(webLink: string | null) {
  if (!webLink) {
    return []
  }

  return webLink
    .split("\n")
    .map((link) => link.trim())
    .filter(Boolean)
}

export default function DeletedProfileDetail({ profile }: Props) {
  const webLinks = getWebLinks(profile.web_link)

  return (
    <div className={deletedProfilesStyles.detailPanel}>
      <div className={styles.detailField}>
        <span className={styles.detailLabel}>web links</span>
        {webLinks.length > 0 ? (
          <div className={deletedProfilesStyles.webLinksList}>
            {webLinks.map((link) => (
              <Link
                key={link}
                href={link as Route}
                className="clickLink"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link}
              </Link>
            ))}
          </div>
        ) : (
          <span>-</span>
        )}
      </div>

      <div className={styles.detailDivider} />

      <div className={styles.detailField}>
        <span className={styles.detailLabel}>leave motive</span>
        <textarea
          className={classnames(deletedProfilesStyles.detailTextArea)}
          rows={3}
          readOnly
          defaultValue={profile.leave_motive ?? ""}
        />
      </div>
    </div>
  )
}
