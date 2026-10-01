"use client"

import { useEffect, useRef } from "react"
import type { TextareaHTMLAttributes } from "react"

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string }

const AutoGrowTextarea = ({ value, ...rest }: Props) => {
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) {
      return
    }
    const style = window.getComputedStyle(el)
    const border =
      parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth)
    // measuring collapses the box for an instant and the browser moves the
    // scroll, which restoring the height does not undo. no paint, no flicker
    const scrollY = window.scrollY
    el.style.height = "auto"
    el.style.height = `${
      el.scrollHeight + (style.boxSizing === "border-box" ? border : 0)
    }px`
    if (window.scrollY !== scrollY) {
      window.scrollTo(window.scrollX, scrollY)
    }
  }, [value])

  return <textarea ref={ref} value={value} {...rest} />
}

export default AutoGrowTextarea
