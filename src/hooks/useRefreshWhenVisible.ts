import { useEffect, useRef } from "react"

// a tab switch fires both events
const MIN_INTERVAL_MS = 5000

// reloads when the tab is shown or its window focused again, so changes made
// in other tabs or by other admins (comments, locks) appear
export function useRefreshWhenVisible(refresh: () => void) {
  const refreshRef = useRef(refresh)
  useEffect(() => {
    refreshRef.current = refresh
  })

  useEffect(() => {
    let last = Date.now()
    const refreshIfVisible = () => {
      if (
        document.visibilityState !== "visible" ||
        Date.now() - last < MIN_INTERVAL_MS
      ) {
        return
      }
      last = Date.now()
      refreshRef.current()
    }
    document.addEventListener("visibilitychange", refreshIfVisible)
    window.addEventListener("focus", refreshIfVisible)
    return () => {
      document.removeEventListener("visibilitychange", refreshIfVisible)
      window.removeEventListener("focus", refreshIfVisible)
    }
  }, [])
}
