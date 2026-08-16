"use client"

import { useEffect, useRef } from "react"
import styles from "./Modal.module.scss"

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface Props {
  children: React.ReactNode
  label: string // accessible name for the dialog (screen readers)
  onClose?: () => void // backdrop click / Escape; omit to make the modal non-dismissable
}

const Modal = ({ children, label, onClose }: Props) => {
  const panelRef = useRef<HTMLDivElement>(null)
  // keep the latest onClose without re-running the mount effect (which would
  // steal focus back on every re-render while the modal is open)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    panelRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current?.()
        return
      }
      if (event.key !== "Tab" || !panelRef.current) {
        return
      }
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null)
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [])

  return (
    <div
      className={styles.overlay}
      onMouseDown={(e) => {
        if (onClose && e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={styles.content}
      >
        {children}
      </div>
    </div>
  )
}

export default Modal
