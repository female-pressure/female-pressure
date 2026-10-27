"use client"

import classnames from "classnames"

import Modal from "./Modal"
import styles from "./ConfirmModal.module.scss"

interface Props {
  heading: string
  children: React.ReactNode
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
  error?: string | null
  busy?: boolean
  tone?: "danger" | "neutral"
  // a second way to confirm, between confirm and cancel
  secondLabel?: string
  onSecond?: () => void
}

const ConfirmModal = ({
  heading,
  children,
  confirmLabel,
  onConfirm,
  onCancel,
  error,
  busy = false,
  tone = "danger",
  secondLabel,
  onSecond,
}: Props) => {
  return (
    <Modal onClose={onCancel} label={heading}>
      <div
        className={classnames(
          styles.modal,
          tone === "neutral" && styles.neutral
        )}
      >
        <h2 className={styles.heading}>{heading}</h2>
        <div className={styles.text}>{children}</div>
        {error && <p className={styles.error}>{error}</p>}
        <div className={styles.buttons}>
          <button
            type="button"
            className={classnames(styles.button, styles.confirm)}
            onClick={onConfirm}
            disabled={busy}
          >
            {confirmLabel}
          </button>
          {secondLabel && onSecond && (
            <button
              type="button"
              className={classnames(styles.button, styles.cancel)}
              onClick={onSecond}
              disabled={busy}
            >
              {secondLabel}
            </button>
          )}
          <button
            type="button"
            className={classnames(styles.button, styles.cancel)}
            onClick={onCancel}
            disabled={busy}
          >
            cancel
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmModal
