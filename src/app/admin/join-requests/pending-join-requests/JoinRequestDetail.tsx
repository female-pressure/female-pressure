import type { JoinRequest } from "@/interfaces/models/memberApplication"
import type { Route } from "next"

import classnames from "classnames"
import { useEffect, useState } from "react"
import Link from "next/link"
import { acceptMessageTemplate, declineMessageTemplate } from "./messages"

import styles from "./JoinRequestsTable.module.scss"

interface Props {
  request: JoinRequest
  deleteRequest: (request: JoinRequest) => void
  acceptRequest: (request: JoinRequest, message: string) => void
  declineRequest: (request: JoinRequest, message: string) => void
}

export default function JoinRequestDetail({
  request,
  acceptRequest,
  declineRequest,
  deleteRequest,
}: Props) {
  const [acceptMessage, setAcceptMessage] = useState("")
  const [declineMessage, setDeclineMessage] = useState("")
  useEffect(() => {
    setAcceptMessage(acceptMessageTemplate(request.first_name ?? ""))
    setDeclineMessage(declineMessageTemplate(request.first_name ?? ""))
  }, [request.first_name])
  return (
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
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellEmail
          )}
        >
          <span className={styles.detailLabel}>email</span>
          {request.email ? (
            <Link
              href={`mailto:${request.email}` as Route}
              className="clickLink"
            >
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
              onChange={(e) => setAcceptMessage(e.target.value)}
              value={acceptMessage}
            />
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.approveButton
            )}
            disabled={!request.email_verified}
            onClick={() => acceptRequest(request, acceptMessage)}
          >
            approve
          </button>
        </div>
        <div className={styles.detailColumn}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>decline</span>
            <textarea
              className={classnames(
                styles.detailTextarea,
                styles.declineTextarea
              )}
              rows={6}
              value={declineMessage}
              onChange={(e) => setDeclineMessage(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.declineButton
            )}
            disabled={!request.email_verified}
            onClick={() => declineRequest(request, declineMessage)}
          >
            decline
          </button>
        </div>
        <div className={styles.detailColumn}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>join motive</span>
            <textarea
              className={styles.detailTextarea}
              rows={3}
              readOnly
              defaultValue={request.join_motive ?? ""}
            />
          </div>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>gender details</span>
            <textarea
              className={styles.detailTextarea}
              rows={3}
              readOnly
              defaultValue={request.gender_explain ?? ""}
            />
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.deleteButton
            )}
            disabled={!request.email_verified}
            onClick={() => deleteRequest(request)}
          >
            delete request
          </button>
        </div>
      </div>
    </div>
  )
}
