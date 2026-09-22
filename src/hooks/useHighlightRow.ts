import { useEffect, useRef, useState } from "react"

/**
 * Briefly highlights a just-saved row: set its key, and the row scrolls into
 * view and fades after `duration` ms. Attach `highlightRowRef` to the row that
 * matches. Which item was saved, and paging to it, stays with the caller.
 */
export function useHighlightRow(duration = 3000) {
  const [highlightKey, setHighlightKey] = useState<string | null>(null)
  const highlightRowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!highlightKey) {
      return
    }
    const frame = requestAnimationFrame(() => {
      highlightRowRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    })
    const timer = setTimeout(() => setHighlightKey(null), duration)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [highlightKey, duration])

  return { highlightKey, setHighlightKey, highlightRowRef }
}
