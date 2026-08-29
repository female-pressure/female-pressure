/** Reads the OS "reduce motion" accessibility setting. Client-side only —
 *  returns false while rendering on the server. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}
