import type { RefObject } from "react"

/**
 * Smooth-scrolls an element into view on the next frame, so it runs after the
 * re-render that (e.g.) changed the page. Used by the admin list managers to
 * bring the list back into view on a pager change.
 */
export function scrollToRef(
  ref: RefObject<HTMLElement | null>,
  block: ScrollLogicalPosition = "start"
) {
  requestAnimationFrame(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block })
  })
}
