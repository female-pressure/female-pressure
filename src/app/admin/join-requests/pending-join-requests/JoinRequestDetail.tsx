import type { JoinRequest } from "@/interfaces/models/memberApplication"
import type { Route } from "next"

import classnames from "classnames"
import Link from "next/link"

import styles from "./JoinRequestsTable.module.scss"

interface Props {
  request: JoinRequest
  deleteRequest: (request: JoinRequest) => void
}

const JoinRequestDetail = ({ request, deleteRequest }: Props) => (
  <div className={styles.detailPanel}>
    <div className={styles.detailTopGrid}>
      <div
        className={classnames(
          styles.detailTopItem,
          styles.detailTopCellWeblink
        )}
      >
        <span className={styles.detailLabel}>web link</span>
        {request.web_link ? (
          <Link
            href={request.web_link as Route}
            className="clickLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            {request.web_link}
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
        <span>{request.member_id}</span>
      </div>
      <div
        className={classnames(styles.detailTopItem, styles.detailTopCellEmail)}
      >
        <span className={styles.detailLabel}>email</span>
        {request.email ? (
          <Link href={`mailto:${request.email}` as Route} className="clickLink">
            {request.email}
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
          {request.workfields?.length
            ? request.workfields.map((field, index, array) => (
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
        <textarea
          className={styles.detailTopCommentInput}
          name={`admin-comment-${request.member_id}`}
          defaultValue={request.comment ?? ""}
          rows={4}
          aria-label="admin comment"
        />
      </div>
    </div>

    <div className={styles.detailDivider} />

    <div className={styles.detailActionsGrid}>
      <div className={styles.detailColumn}>
        <div className={styles.detailField}>
          <span className={styles.detailLabel}>approve</span>
          <textarea
            className={classnames(
              styles.detailTextarea,
              styles.approveTextarea
            )}
            rows={6}
            defaultValue={`dear ${request.first_name ?? ""},

thank you very much for your application and  welcome to our network!

please create your account using the link below:
[create account link]

this link will remain valid for 7 days.

once your account is created, you will be able to complete your profile on the female:pressure website.

all the best,
your f:p admin squad`}
          />
        </div>
        <button
          type="button"
          className={classnames(
            styles.detailActionButton,
            styles.approveButton
          )}
          disabled={!request.email_verified || request.email_verified === ""}
        >
          approve
        </button>
      </div>
      <div className={styles.detailColumn}>
        <div className={styles.detailField}>
          <span className={styles.detailLabel}>deny</span>
          <textarea
            className={classnames(styles.detailTextarea, styles.denyTextarea)}
            rows={6}
            defaultValue={`dear ${request.first_name ?? ""},

thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

all the best,
your f:p admin squad`}
          />
        </div>
        <button
          type="button"
          className={classnames(styles.detailActionButton, styles.denyButton)}
        >
          deny
        </button>
      </div>
      <div className={styles.detailColumn}>
        <div className={styles.detailField}>
          <span className={styles.detailLabel}>join motive</span>
          <textarea
            className={styles.detailTextarea}
            rows={3}
            defaultValue={request.join_motive ?? ""}
          />
        </div>
        <div className={styles.detailField}>
          <span className={styles.detailLabel}>gender details</span>
          <textarea
            className={styles.detailTextarea}
            rows={3}
            defaultValue={request.gender_explain ?? ""}
          />
        </div>
        <button
          type="button"
          className={classnames(styles.detailActionButton, styles.deleteButton)}
          onClick={() => {
            deleteRequest(request)
          }}
        >
          delete request
        </button>
      </div>
    </div>
  </div>
)

export default JoinRequestDetail
