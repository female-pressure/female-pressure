import type { JoinRequest } from "@/interfaces/models/memberApplication"

import MaskedIcon from "@/components/shared/MaskedIcon"
import { formatDate } from "@/lib/timeFormat"

import styles from "../../MobileCards.module.scss"

const fullName = ({ first_name, last_name }: JoinRequest) =>
  [first_name, last_name].filter(Boolean).join(" ") || "-"

export default function JoinRequestCards({
  requests,
}: {
  requests: JoinRequest[]
}) {
  if (requests.length === 0) {
    return <p className={styles.empty}>nothing pending</p>
  }

  const newestFirst = [...requests].sort(
    (a, b) => new Date(b.created).getTime() - new Date(a.created).getTime()
  )

  return (
    <ul className={styles.list}>
      {newestFirst.map((request) => (
        <li key={request.member_id} className={styles.card}>
          <div className={styles.head}>
            <h2 className={styles.title}>
              {request.artist_name || fullName(request)}
            </h2>
            <span className={styles.date}>{formatDate(request.created)}</span>
          </div>
          {request.possible_duplicates?.length > 0 && (
            <p className={styles.existing}>existing member?</p>
          )}
          {request.artist_name && (
            <p className={styles.line}>{fullName(request)}</p>
          )}
          {request.web_link ? (
            <a
              href={request.web_link}
              className="clickLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              {request.web_link}
            </a>
          ) : (
            <p className={styles.line}>no link</p>
          )}
          {request.workfields?.length ? (
            <p className={styles.workfields}>
              {request.workfields.map((field, index, array) => (
                <span key={field} style={{ whiteSpace: "nowrap" }}>
                  <span>{field}</span>
                  {index < array.length - 1 ? "," : ""}
                </span>
              ))}
            </p>
          ) : null}
          <p className={styles.line}>
            <span className={styles.label}>gender checkbox:</span>{" "}
            {request.special_gender ? (
              <b>yes</b>
            ) : (
              <b className={styles.genderNo}>no</b>
            )}
          </p>
          <details className={styles.details}>
            <summary className={styles.summary}>
              <MaskedIcon
                className={styles.arrow}
                src="/symbols/dropdown-arrow-filled.svg"
                width={6}
                height={12}
                color="currentColor"
              />
              join motive · gender details
            </summary>
            <p className={styles.detailLabel}>join motive</p>
            <p className={styles.detailText}>{request.join_motive || "-"}</p>
            <p className={styles.detailLabel}>gender details</p>
            <p className={styles.detailText}>{request.gender_explain || "-"}</p>
          </details>
        </li>
      ))}
    </ul>
  )
}
