"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useClickOutside } from "@/hooks/useClickOutside"
import style from "./FlashMessage.module.scss"

// notice is 0 on purpose: it stays until dismissed.
const defaultDurations = {
  success: 4,
  error: 10,
  warning: 7,
  notice: 0,
  deleted: 4,
}

// a reference code as the server appends it, e.g. "[code K7M3QX]"
const referencePattern = /\[code ([A-Z2-9]{6})\]/

interface Props {
  children: React.ReactNode
  isVisible?: boolean
  duration?: number // Duration in seconds
  variant?: "success" | "error" | "warning" | "notice" | "deleted"
  callback?: () => void
}

export default function FlashMessage({
  children,
  isVisible = false,
  duration,
  variant = "success",
  callback,
}: Props) {
  const [show, setShow] = useState(isVisible)
  const messageRef = useRef<HTMLDivElement>(null)

  const reference =
    typeof children === "string" ? referencePattern.exec(children) : null

  // an admin route puts the database's own text on a second line
  const lineBreak =
    reference && typeof children === "string" ? children.indexOf("\n") : -1
  const text =
    lineBreak >= 0 && typeof children === "string"
      ? children.slice(0, lineBreak)
      : children
  const databaseText =
    lineBreak >= 0 && typeof children === "string"
      ? children.slice(lineBreak + 1)
      : null

  // a message with a code stays until it is dismissed, so the code can be copied
  const durationToUse = reference ? 0 : (duration ?? defaultDurations[variant])

  // callback lives in a ref so dismiss can stay stable across renders. Callers
  // pass an inline arrow, which changes identity on every parent render; with
  // that in the timer's dependencies the timeout would be cleared and re-armed
  // each time, and a message could outlive its duration indefinitely.
  const callbackRef = useRef(callback)
  useEffect(() => {
    callbackRef.current = callback
  })

  const dismiss = useCallback(() => {
    setShow(false)
    callbackRef.current?.()
  }, [])

  useEffect(() => {
    setShow(isVisible)
  }, [isVisible])

  useEffect(() => {
    if (!show || durationToUse <= 0) {
      return
    }
    const timer = setTimeout(dismiss, durationToUse * 1000)
    return () => clearTimeout(timer)
  }, [show, durationToUse, dismiss])

  useClickOutside([messageRef], [dismiss], [show])

  if (!show) {
    return null
  }

  const variantClass =
    variant === "error"
      ? style.errorFlashMessage
      : variant === "warning"
        ? style.warningFlashMessage
        : variant === "notice"
          ? style.noticeFlashMessage
          : variant === "deleted"
            ? style.deletedFlashMessage
            : ""

  return (
    <div className={`${style.flashMessage} ${variantClass}`} ref={messageRef}>
      <span className={style.message}>
        {reference && typeof text === "string" ? (
          <>
            {text.slice(0, reference.index)}[code{" "}
            <span className={style.referenceCode}>{reference[1]}</span>]
            {text.slice(reference.index + reference[0].length)}
          </>
        ) : (
          text
        )}
        {databaseText && (
          <span className={style.databaseText}>{databaseText}</span>
        )}
      </span>
    </div>
  )
}
