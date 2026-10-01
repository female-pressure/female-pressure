import type { RefObject } from "react"

/** on the next frame, so it runs after the re-render that changed the page */
export function scrollToRef(
  ref: RefObject<HTMLElement | null>,
  block: ScrollLogicalPosition = "start"
) {
  requestAnimationFrame(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block })
  })
}
