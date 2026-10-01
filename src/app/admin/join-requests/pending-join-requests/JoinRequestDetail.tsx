import type { JoinRequest } from "@/interfaces/models/memberApplication"
import type { Route } from "next"

import classnames from "classnames"
import { useEffect, useState } from "react"
import Link from "next/link"
import CommentField from "@/components/admin/CommentField"
import { loadComment, saveComment } from "@/components/admin/commentRequests"
import LockAgainButton from "@/components/admin/LockAgainButton"
import InputError, { fieldAria } from "@/components/form/InputError"
import {
  approveMessageSchema,
  declineMessageSchema,
  issuesByField,
} from "@/lib/validation/schemas"
import { DECLINE_BODY_DEFAULT } from "./messages"
import {
  APPROVE_INTRO_DEFAULT,
  APPROVE_OUTRO_DEFAULT,
  APPROVE_LINK_INSTRUCTION,
  LINK_PLACEHOLDER,
  approveValidityLine,
} from "@/email/ApproveEmail"
import { greeting } from "@/email/signature"
import {
  DECLINE_DUP_INTRO_DEFAULT,
  DECLINE_DUP_OUTRO_DEFAULT,
  DECLINE_LINK_PLACEHOLDERS,
} from "@/email/declineEmail"

import ErrorMark from "@/components/form/ErrorMark"

import styles from "./JoinRequestsTable.module.scss"

interface Props {
  request: JoinRequest
  linkValidity: string
  deleteRequest: (request: JoinRequest) => void
  approveRequest: (
    request: JoinRequest,
    segments: { intro: string; outro: string }
  ) => void
  declineRequest: (
    request: JoinRequest,
    payload: { message: string } | { intro: string; outro: string }
  ) => void
  onDeclineTemplateChange?: (useDuplicate: boolean) => void
  // the edit lock ran out: actions disabled until "lock again" works
  lockLost: boolean
  // another admin holds the record meanwhile: a note instead of the button
  lockTakenByOther: boolean
  onRelock: () => void
  // changes when the record was reloaded after locking again
  reloadKey: number
  // the approval was refused for the web link
  webLinkRefused?: boolean
  // an unexpected error, shown in the page's flash
  onError: (message: string) => void
}

export default function JoinRequestDetail({
  request,
  linkValidity,
  approveRequest,
  declineRequest,
  deleteRequest,
  onDeclineTemplateChange,
  lockLost,
  lockTakenByOther,
  onRelock,
  reloadKey,
  webLinkRefused,
  onError,
}: Props) {
  const [approveIntro, setApproveIntro] = useState("")
  const [approveOutro, setApproveOutro] = useState("")
  const [declineBody, setDeclineBody] = useState("")
  const [declineIntro, setDeclineIntro] = useState("")
  const [declineOutro, setDeclineOutro] = useState("")
  const [useDuplicateTemplate, setUseDuplicateTemplate] = useState(false)
  const [approveErrors, setApproveErrors] = useState<Record<string, string[]>>(
    {}
  )
  const [declineErrors, setDeclineErrors] = useState<Record<string, string[]>>(
    {}
  )

  const isDuplicate = (request.possible_duplicates?.length ?? 0) > 0
  // an applicant who has not verified yet has the address in email_tobe and a
  // null email;
  const isUnverifiedEmail = !request.email && !!request.email_tobe
  const emailAddress = isUnverifiedEmail ? request.email_tobe : request.email
  // nothing here can be acted on until the applicant has verified their email:
  // the actions are refused server-side anyway, and the message drafts would
  // never be sent. read-only rather than disabled keeps them selectable and
  // picks up .detailTextarea:read-only { cursor: default }. the same once the
  // edit lock is lost, greyed then as well.
  const canAct = !!request.email_verified && !lockLost
  const lockLostClass = lockLost && styles.lockLost

  // fresh: the table row can be older than the lock. read-only until loaded
  const [freshComment, setFreshComment] = useState<string | null>(null)
  const [commentLoadFailed, setCommentLoadFailed] = useState(false)
  useEffect(() => {
    let current = true
    setFreshComment(null)
    setCommentLoadFailed(false)
    loadComment(request.member_id).then((result) => {
      if (!current) {
        return
      }
      if (result.ok) {
        setFreshComment(result.comment)
      } else {
        setCommentLoadFailed(true)
        if (result.error) {
          onError(result.error)
        }
      }
    })
    return () => {
      current = false
    }
  }, [request.member_id, reloadKey])

  useEffect(() => {
    const hello = greeting(request.first_name ?? "")
    setApproveIntro(`${hello}\n\n${APPROVE_INTRO_DEFAULT}`)
    setApproveOutro(APPROVE_OUTRO_DEFAULT)
    setDeclineBody(`${hello}\n\n${DECLINE_BODY_DEFAULT}`)
    setDeclineIntro(`${hello}\n\n${DECLINE_DUP_INTRO_DEFAULT}`)
    setDeclineOutro(DECLINE_DUP_OUTRO_DEFAULT)
    setUseDuplicateTemplate(isDuplicate)
    setApproveErrors({})
    setDeclineErrors({})
  }, [request.member_id])

  const submitApprove = () => {
    const segments = { intro: approveIntro, outro: approveOutro }
    const parsed = approveMessageSchema.safeParse(segments)
    if (!parsed.success) {
      setApproveErrors(issuesByField(parsed.error))
      return
    }
    approveRequest(request, segments)
  }

  const submitDecline = () => {
    const payload = useDuplicateTemplate
      ? { intro: declineIntro, outro: declineOutro }
      : { message: declineBody }
    const parsed = declineMessageSchema.safeParse(payload)
    if (!parsed.success) {
      setDeclineErrors(issuesByField(parsed.error))
      return
    }
    declineRequest(request, payload)
  }

  // a message under the textarea and the "!" in it
  const textError = (
    aria: ReturnType<typeof fieldAria>,
    errors: Record<string, string[]>,
    field: string
  ) => ({
    className: errors[field] && styles.textRefused,
    aria: aria.props(field, errors[field]),
    message: errors[field] && (
      <InputError id={aria.id(field)} error={errors[field][0]} />
    ),
  })
  const approveAria = fieldAria("approve")
  const declineAria = fieldAria("decline")
  const approveIntroError = textError(approveAria, approveErrors, "intro")
  const approveOutroError = textError(approveAria, approveErrors, "outro")
  const declineIntroError = textError(declineAria, declineErrors, "intro")
  const declineOutroError = textError(declineAria, declineErrors, "outro")
  const declineBodyError = textError(declineAria, declineErrors, "message")
  const clearError = (setErrors: typeof setApproveErrors, field: string) =>
    setErrors((errors) => {
      const rest = { ...errors }
      delete rest[field]
      return rest
    })

  useEffect(() => {
    onDeclineTemplateChange?.(useDuplicateTemplate)
  }, [useDuplicateTemplate, onDeclineTemplateChange])
  return (
    <div
      className={classnames(
        styles.detailPanel,
        isDuplicate && styles.detailPanelWarning,
        useDuplicateTemplate && styles.detailPanelDupTemplate
      )}
    >
      {lockLost && (
        <LockAgainButton onClick={onRelock} takenByOther={lockTakenByOther} />
      )}
      <div className={styles.detailTopGrid}>
        <div
          className={classnames(
            styles.detailTopItem,
            styles.detailTopCellWeblink
          )}
        >
          <label className={styles.detailLabel}>web link</label>
          <span className={classnames(webLinkRefused && styles.detailRefused)}>
            {webLinkRefused && (
              <>
                <ErrorMark />
                <span className="visuallyHidden">marked:</span>
              </>
            )}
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
          </span>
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
          <label className={styles.detailLabel}>
            {isUnverifiedEmail ? "unverified email" : "email"}
          </label>
          {emailAddress ? (
            <Link
              href={`mailto:${emailAddress}` as Route}
              className={classnames(
                "clickLink",
                isUnverifiedEmail && styles.unverifiedEmail
              )}
            >
              {emailAddress}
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
            key={`${reloadKey}-${freshComment !== null}`}
            className={classnames(styles.detailTopCommentInput, lockLostClass)}
            ariaLabel="admin comment"
            comment={freshComment ?? request.comment ?? ""}
            save={(text) => saveComment(request.member_id, text)}
            readOnly={lockLost || freshComment === null}
            onError={onError}
            loadFailed={commentLoadFailed}
          />
        </div>
      </div>

      {(request.possible_duplicates?.length ?? 0) > 0 && (
        <div className={styles.dupPanel}>
          {request.possible_duplicates.map((dup) => {
            const name = dup.display_name || `member ${dup.member_id}`
            return (
              <span key={dup.member_id} className={styles.dupItem}>
                {dup.slug ? (
                  <Link
                    href={`/p/${dup.slug}` as Route}
                    className={classnames("clickLink", styles.dupLink)}
                    title={name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {name}
                  </Link>
                ) : (
                  <span className={styles.dupLink} title={name}>
                    {name}
                  </span>
                )}
                <span className={styles.dupReason}>
                  : possible existing member, match on{" "}
                  {dup.matched_on.join(", ")}, check before approving!
                </span>
                {dup.is_legacy && (
                  <span className={styles.dupLegacyTag}>legacy</span>
                )}
              </span>
            )
          })}
        </div>
      )}

      <div className={styles.detailDivider} />

      <div className={styles.detailActionsGrid}>
        <div className={styles.detailColumn}>
          <div className={styles.detailField}>
            <span className={styles.detailLabel}>approve</span>
            <div className={styles.approveComposer}>
              <textarea
                className={classnames(
                  styles.detailTextarea,
                  styles.approveTextarea,
                  styles.composerIntro,
                  lockLostClass,
                  approveIntroError.className
                )}
                aria-label="approval message intro"
                {...approveIntroError.aria}
                readOnly={!canAct}
                rows={5}
                value={approveIntro}
                onChange={(e) => {
                  setApproveIntro(e.target.value)
                  clearError(setApproveErrors, "intro")
                }}
              />
              {approveIntroError.message}
              <div
                className={styles.composerFixed}
                aria-label="account link section, always sent, not editable"
              >
                <p className={styles.composerFixedLine}>
                  {APPROVE_LINK_INSTRUCTION}
                </p>
                <p className={styles.composerFixedLine}>{LINK_PLACEHOLDER}</p>
                <p className={styles.composerFixedLine}>
                  {approveValidityLine(linkValidity)}
                </p>
              </div>
              <textarea
                className={classnames(
                  styles.detailTextarea,
                  styles.approveTextarea,
                  styles.composerSegment,
                  lockLostClass,
                  approveOutroError.className
                )}
                aria-label="approval message closing"
                {...approveOutroError.aria}
                readOnly={!canAct}
                rows={3}
                value={approveOutro}
                onChange={(e) => {
                  setApproveOutro(e.target.value)
                  clearError(setApproveErrors, "outro")
                }}
              />
              {approveOutroError.message}
            </div>
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.approveButton,
              lockLostClass
            )}
            disabled={!canAct}
            onClick={submitApprove}
          >
            approve
          </button>
        </div>
        <div className={styles.detailColumn}>
          <div className={styles.detailField}>
            <div className={styles.declineTabs} role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={!useDuplicateTemplate}
                className={classnames(
                  styles.declineTab,
                  !useDuplicateTemplate && styles.declineTabActive
                )}
                onClick={() => setUseDuplicateTemplate(false)}
              >
                standard decline
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={useDuplicateTemplate}
                className={classnames(
                  styles.declineTab,
                  useDuplicateTemplate && styles.declineTabActive
                )}
                onClick={() => setUseDuplicateTemplate(true)}
              >
                duplicate decline
              </button>
            </div>
            <div className={styles.approveComposer}>
              {useDuplicateTemplate ? (
                <>
                  <textarea
                    className={classnames(
                      styles.detailTextarea,
                      styles.declineTextarea,
                      styles.composerIntro,
                      lockLostClass,
                      declineIntroError.className
                    )}
                    aria-label="decline message intro"
                    {...declineIntroError.aria}
                    readOnly={!canAct}
                    rows={10}
                    value={declineIntro}
                    onChange={(e) => {
                      setDeclineIntro(e.target.value)
                      clearError(setDeclineErrors, "intro")
                    }}
                  />
                  {declineIntroError.message}
                  <div
                    className={styles.composerFixed}
                    aria-label="link section, always sent, not editable"
                  >
                    {DECLINE_LINK_PLACEHOLDERS.split("\n").map((line) => (
                      <p key={line} className={styles.composerFixedLine}>
                        {line}
                      </p>
                    ))}
                  </div>
                  <textarea
                    className={classnames(
                      styles.detailTextarea,
                      styles.declineTextarea,
                      styles.composerIntro,
                      lockLostClass,
                      declineOutroError.className
                    )}
                    aria-label="decline message closing"
                    {...declineOutroError.aria}
                    readOnly={!canAct}
                    rows={7}
                    value={declineOutro}
                    onChange={(e) => {
                      setDeclineOutro(e.target.value)
                      clearError(setDeclineErrors, "outro")
                    }}
                  />
                  {declineOutroError.message}
                </>
              ) : (
                <>
                  <textarea
                    className={classnames(
                      styles.detailTextarea,
                      styles.declineTextarea,
                      styles.composerSegment,
                      lockLostClass,
                      declineBodyError.className
                    )}
                    aria-label="decline message"
                    {...declineBodyError.aria}
                    readOnly={!canAct}
                    rows={6}
                    value={declineBody}
                    onChange={(e) => {
                      setDeclineBody(e.target.value)
                      clearError(setDeclineErrors, "message")
                    }}
                  />
                  {declineBodyError.message}
                </>
              )}
            </div>
          </div>
          <button
            type="button"
            className={classnames(
              styles.detailActionButton,
              styles.declineButton,
              lockLostClass
            )}
            disabled={!canAct}
            onClick={submitDecline}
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
              styles.deleteButton,
              lockLostClass
            )}
            disabled={!canAct}
            onClick={() => deleteRequest(request)}
          >
            delete request
          </button>
        </div>
      </div>
    </div>
  )
}
