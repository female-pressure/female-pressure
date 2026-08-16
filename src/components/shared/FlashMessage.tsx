"use client"

import { useEffect, useState, useRef } from "react"
import style from "./FlashMessage.module.scss"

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
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const defaultDurations = {
    success: 4,
    error: 10,
    warning: 7,
    notice: 0,
    deleted: 4,
  }
  const durationToUse = duration || defaultDurations[variant]

  function dismiss() {
    setShow(false)
    if (callback) {
      callback()
    }
  }

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    setShow(isVisible)

    if (isVisible && durationToUse > 0) {
      timerRef.current = setTimeout(dismiss, durationToUse * 1000)
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        messageRef.current &&
        !messageRef.current.contains(event.target as Node)
      ) {
        dismiss()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isVisible, duration])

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
      <span className={style.message}>{children}</span>
    </div>
  )
}
