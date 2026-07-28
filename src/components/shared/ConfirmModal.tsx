"use client"

import { useEffect, useRef } from "react"
import classnames from "classnames"

import styles from "./ConfirmModal.module.scss"

interface Props {
  heading: string
  children: React.ReactNode
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
  error?: string | null
  busy?: boolean
}

const ConfirmModal = ({
  heading,
  children,
  confirmLabel,
  onConfirm,
  onCancel,
  error,
  busy = false,
}: Props) => {
  const modalRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onCancel()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [onCancel])

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.text}>{children}</p>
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
    </div>
  )
}

export default ConfirmModal
