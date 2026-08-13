import { useEffect, useRef, useState } from "react"

/**
 * Briefly highlights a just-saved row: set its key via setHighlightKey, and the
 * effect scrolls the row into view and clears the highlight after `duration` ms.
 * Attach `highlightRowRef` to whichever row currently matches highlightKey.
 *
 * The per-page logic that decides *which* item was saved (and pages to it) stays
 * in the caller; this hook only owns the shared scroll-into-view + auto-clear.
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
