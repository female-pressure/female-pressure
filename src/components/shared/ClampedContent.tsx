"use client"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import type { CSSProperties, ReactNode } from "react"

import styles from "./ClampedContent.module.scss"

type Props = {
  lines: number
  moreLabel: string
  lessLabel: string
  className?: string
  wrapperClassName?: string
  toggleClassName?: string
  // when true, the "more" toggle overlays the end of the last clamped line
  // instead of sitting on its own line beneath
  inlineMore?: boolean
  // pass html for dangerouslySetInnerHTML content, or children for nodes
  html?: string
  children?: ReactNode
}

// clamps content to a number of lines and reveals a toggle only when the
// content actually overflows. a ResizeObserver re-measures after layout
// changes (web-font load, reflow, viewport change) so the toggle appears
// reliably, including on mobile.
const ClampedContent = ({
  lines,
  moreLabel,
  lessLabel,
  className,
  wrapperClassName,
  toggleClassName,
  inlineMore,
  html,
  children,
}: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [overflowing, setOverflowing] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) {
      return
    }
    const measure = () => {
      // only trust the measurement while clamped; keep the toggle once shown
      if (!expanded) {
        setOverflowing(el.scrollHeight > el.clientHeight + 1)
      }
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [expanded])

  const style = expanded
    ? undefined
    : ({
        display: "-webkit-box",
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: lines,
        overflow: "hidden",
      } as CSSProperties)

  const inlineActive = Boolean(inlineMore) && !expanded

  return (
    <div
      className={classnames(wrapperClassName, {
        [styles.inlineWrapper]: inlineActive,
      })}
    >
      {html !== undefined ? (
        <div
          ref={ref}
          className={className}
          style={style}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <div ref={ref} className={className} style={style}>
          {children}
        </div>
      )}
      {overflowing && (
        <button
          type="button"
          className={classnames(styles.toggle, toggleClassName, {
            [styles.inlineToggle]: inlineActive,
          })}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? lessLabel : moreLabel}
        </button>
      )}
    </div>
  )
}

export default ClampedContent
