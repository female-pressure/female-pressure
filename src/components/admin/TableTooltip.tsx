"use client"

import classnames from "classnames"
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import styles from "./TableTooltip.module.scss"

type Props = {
  text: string
  children: React.ReactNode
  // the wrapper cuts its text off and shows the tooltip only when it did
  truncated?: boolean
  // keeps case and line breaks (comments)
  verbatim?: boolean
}

const GAP = 6
const MARGIN = 8

// rendered into the body, so table cells with overflow: hidden cannot clip it
export default function TableTooltip({
  text,
  children,
  truncated = false,
  verbatim = false,
}: Props) {
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const [position, setPosition] = useState<{
    top: number
    left: number
  } | null>(null)
  const triggerRef = useRef<HTMLSpanElement>(null)
  const tooltipRef = useRef<HTMLSpanElement>(null)
  const id = useId()

  const show = () => {
    const trigger = triggerRef.current
    if (!trigger || (truncated && trigger.scrollWidth <= trigger.clientWidth)) {
      return
    }
    setAnchor(trigger.getBoundingClientRect())
  }

  const hide = () => {
    setAnchor(null)
    setPosition(null)
  }

  // below the trigger, above it when there is no room, inside the window
  useLayoutEffect(() => {
    if (!anchor || !tooltipRef.current) {
      return
    }
    const { width, height } = tooltipRef.current.getBoundingClientRect()
    const below = anchor.bottom + GAP
    const top =
      below + height > window.innerHeight - MARGIN
        ? anchor.top - GAP - height
        : below
    const left = Math.max(
      MARGIN,
      Math.min(anchor.left, window.innerWidth - MARGIN - width)
    )
    setPosition({ top, left })
  }, [anchor])

  useEffect(() => {
    if (!anchor) {
      return
    }
    const close = () => {
      setAnchor(null)
      setPosition(null)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close()
      }
    }
    document.addEventListener("keydown", closeOnEscape)
    window.addEventListener("scroll", close, true)
    window.addEventListener("resize", close)
    return () => {
      document.removeEventListener("keydown", closeOnEscape)
      window.removeEventListener("scroll", close, true)
      window.removeEventListener("resize", close)
    }
  }, [anchor])

  return (
    <span
      ref={triggerRef}
      className={classnames(truncated && styles.truncated)}
      tabIndex={truncated ? undefined : 0}
      aria-describedby={anchor ? id : undefined}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {anchor &&
        createPortal(
          <span
            id={id}
            ref={tooltipRef}
            role="tooltip"
            className={classnames(styles.tooltip, verbatim && styles.verbatim)}
            style={position ?? { visibility: "hidden" }}
          >
            {text}
          </span>,
          document.body
        )}
    </span>
  )
}
