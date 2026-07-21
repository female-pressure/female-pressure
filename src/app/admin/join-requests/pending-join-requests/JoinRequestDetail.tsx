import type { JoinRequest } from "@/interfaces/models/memberApplication"
import type { Route } from "next"

import classnames from "classnames"
import { useEffect, useState } from "react"
import Link from "next/link"
import CommentField from "@/components/admin/CommentField"
import { DECLINE_BODY_DEFAULT } from "./messages"
import {
  ACCEPT_INTRO_DEFAULT,
  ACCEPT_OUTRO_DEFAULT,
  ACCEPT_LINK_INSTRUCTION,
  LINK_PLACEHOLDER,
  greeting,
  acceptValidityLine,
} from "@/email/acceptEmail"

import styles from "./JoinRequestsTable.module.scss"

interface Props {
  request: JoinRequest
  linkValidity: string
  deleteRequest: (request: JoinRequest) => void
  acceptRequest: (
    request: JoinRequest,
    segments: { intro: string; outro: string }
  ) => void
  declineRequest: (request: JoinRequest, message: string) => void
}

export default function JoinRequestDetail({
  request,
  linkValidity,
  acceptRequest,
  declineRequest,
  deleteRequest,
}: Props) {
  const [acceptIntro, setAcceptIntro] = useState("")
  const [acceptOutro, setAcceptOutro] = useState("")
  const [declineBody, setDeclineBody] = useState("")
  useEffect(() => {
    setAcceptIntro(ACCEPT_INTRO_DEFAULT)
    setAcceptOutro(ACCEPT_OUTRO_DEFAULT)
    setDeclineBody(DECLINE_BODY_DEFAULT)
  }, [request.member_id])
  return (
    <div className={styles.detailPanel}>
      <div className={styles.detailTopGrid}>
        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellWeblink
          )}
        >
          <label className={styles.detailLabel}>web link</label>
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
          <label className={styles.detailLabel}>member id</label>
          <span>{request.member_id}</span>
        </div>
        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellEmail
          )}
        >
          <label className={styles.detailLabel}>email</label>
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
          <label className={styles.detailLabel}>work fields</label>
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
          <label className={styles.detailLabel}>comment</label>
          <CommentField
            className={styles.detailTopCommentInput}
            ariaLabel="admin comment"
            defaultValue={request.comment ?? ""}
            memberId={request.member_id}
          />
        </div>
      </div>

      <div className={styles.detailDivider} />

      <div className={styles.detailActionsGrid}>
        <div className={styles.detailColumn}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>approve</span>
            <div className={styles.approveComposer}>
              <p className={styles.composerFixedLine}>
                {greeting(request.first_name ?? "")}
              </p>
              <textarea
                className={classnames(
                  styles.detailTextarea,
                  styles.approveTextarea,
                  styles.composerIntro
                )}
                aria-label="approval message intro"
                rows={3}
                value={acceptIntro}
                onChange={(e) => setAcceptIntro(e.target.value)}
              />
              <div
                className={styles.composerFixed}
                aria-label="account link section — always sent, not editable"
              >
                <p className={styles.composerFixedLine}>
                  {ACCEPT_LINK_INSTRUCTION}
                </p>
                <p className={styles.composerFixedLine}>{LINK_PLACEHOLDER}</p>
                <p className={styles.composerFixedLine}>
                  {acceptValidityLine(linkValidity)}
                </p>
              </div>
              <textarea
                className={classnames(
                  styles.detailTextarea,
                  styles.approveTextarea,
                  styles.composerSegment
                )}
                aria-label="approval message closing"
                rows={3}
                value={acceptOutro}
                onChange={(e) => setAcceptOutro(e.target.value)}
              />
            </div>
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.approveButton
            )}
            disabled={!request.email_verified}
            onClick={() =>
              acceptRequest(request, {
                intro: acceptIntro,
                outro: acceptOutro,
              })
            }
          >
            approve
          </button>
        </div>
        <div className={styles.detailColumn}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>decline</span>
            <div className={styles.approveComposer}>
              <p className={styles.composerFixedLine}>
                {greeting(request.first_name ?? "")}
              </p>
              <textarea
                className={classnames(
                  styles.detailTextarea,
                  styles.declineTextarea,
                  styles.composerSegment
                )}
                aria-label="decline message"
                rows={6}
                value={declineBody}
                onChange={(e) => setDeclineBody(e.target.value)}
              />
            </div>
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.declineButton
            )}
            disabled={!request.email_verified}
            onClick={() =>
              declineRequest(
                request,
                `${greeting(request.first_name ?? "")}\n\n${declineBody}`
              )
            }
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
            <span
              className={classnames(
                styles.detailLabel,
                !request.special_gender && styles.labelGenderMissing
              )}
            >
              gender details
            </span>
            <textarea
              className={classnames(
                styles.detailTextarea,
                !request.special_gender && styles.textareaGenderMissing
              )}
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
