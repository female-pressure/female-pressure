"use client"

import classnames from "classnames"
import { useState, type ReactNode } from "react"

import ConfirmModal from "@/components/shared/ConfirmModal"
import WebLinkField from "@/components/form/WebLinkField"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { isGeneralFailure, responseError } from "@/lib/http"
import { urlValidator } from "@/lib/validation/validators"
import styles from "./page.module.scss"

type Action = "replace" | "suggest"

export interface ReplaceDone {
  action: Action
  target: string | null
  // every place written, for the flash
  places: number
}

interface Props {
  link: string
  // a suggestion, or else the permanent redirect's target
  prefill: string | null
  // where the link is used, as the page knows it; shown to superadmins only
  places: ReactNode
  // how many places carry it: "everywhere" only for more than one
  placesCount: number
  // a static page carries it too: the code keeps the old link
  inCode: boolean
  canReplace: boolean
  // for the service icon in the field
  mediaDomains: MediaDomain[]
  onClose: () => void
  onDone: (done: ReplaceDone) => void
  // not about this link: the page closes the dialog and shows it in the flash
  onFailure: (message: string) => void
}

// a link in several places, replaced in all of them at once by a superadmin,
// or a suggestion for one; an empty suggestion withdraws it
const ReplaceLinkDialog = ({
  link,
  prefill,
  places,
  placesCount,
  inCode,
  canReplace,
  mediaDomains,
  onClose,
  onDone,
  onFailure,
}: Props) => {
  const [value, setValue] = useState(prefill ?? "")
  // until the admin types, the prefill looks like a placeholder
  const [edited, setEdited] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const target = value.trim()

  const send = async (action: Action) => {
    if (action === "replace" && !target) {
      setError("please enter the new link")
      return
    }
    // the field shows its own message, once is enough
    if (target && !urlValidator.safeParse(target).success) {
      setError(null)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const response = await fetch("/api/admin/link-check/replacement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, link, target }),
      })
      const body = await response.json().catch(() => null)
      if (!response.ok) {
        const message = responseError(
          response,
          body ?? {},
          "failed to save the new link"
        )
        if (isGeneralFailure(response)) {
          onFailure(message)
        } else {
          setError(message)
        }
        return
      }
      const written = Object.values(
        (body?.applied ?? {}) as Record<string, number>
      ).reduce((sum, count) => sum + count, 0)
      onDone({ action, target: target || null, places: written })
    } catch {
      onFailure("failed to save the new link")
    } finally {
      setBusy(false)
    }
  }

  return (
    <ConfirmModal
      tone="neutral"
      heading={canReplace ? "replace the link?" : "suggest a new link?"}
      confirmLabel={
        busy
          ? "saving…"
          : !canReplace
            ? "suggest"
            : placesCount > 1
              ? "replace everywhere"
              : "replace"
      }
      onConfirm={() => send(canReplace ? "replace" : "suggest")}
      secondLabel={canReplace ? "save as suggestion" : undefined}
      onSecond={canReplace ? () => send("suggest") : undefined}
      onCancel={onClose}
      error={error}
      busy={busy}
    >
      <span className={styles.modalLine}>
        <a
          className="clickLink"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link}
        </a>
      </span>
      <label htmlFor="replacement" className={styles.modalBecomes}>
        replace with:
      </label>
      <div
        className={classnames(
          styles.replaceField,
          !edited && prefill && styles.prefilled
        )}
      >
        <WebLinkField
          id="replacement"
          value={value}
          onChange={(next) => {
            if (next !== value) {
              setValue(next)
              setEdited(true)
            }
          }}
          mediaDomains={mediaDomains}
          errorId="replacement-error"
          placeholder="https://…"
        />
      </div>
      {canReplace && (
        <>
          <span className={styles.modalLabel}>in:</span>
          {places}
          {inCode && (
            <span className={styles.modalGap}>
              app code: suggestion only, changed by hand
            </span>
          )}
        </>
      )}
    </ConfirmModal>
  )
}

export default ReplaceLinkDialog

// a suggested replacement on a row: the link, who suggested it and when
export const SuggestionLine = ({
  replacement,
  name,
  date,
}: {
  replacement: string
  name: string | null
  date: string | null
}) => (
  <div className={styles.suggestionLine}>
    suggested:{" "}
    <a
      className="clickLink"
      href={replacement}
      target="_blank"
      rel="noopener noreferrer"
    >
      {replacement}
    </a>
    <span className={styles.medium}>
      [{[name, date].filter(Boolean).join(", ")}]
    </span>
  </div>
)

export const today = () => new Date().toISOString().slice(0, 10)
