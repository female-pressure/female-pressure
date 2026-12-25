import { useEffect } from "react"
import { useRouter } from "next/navigation"

// an admin coming from her own record releases its lock only once this page shows
const FIRST_CHECK_MS = 1000
const REPEAT_MS = 30_000

// reloads the data of a page that opened locked, so it unlocks without a reload
export function useLockRecheck(isLocked: boolean, repeat = false) {
  const router = useRouter()

  useEffect(() => {
    if (!isLocked) {
      return
    }
    const firstCheck = setTimeout(() => router.refresh(), FIRST_CHECK_MS)
    const interval = repeat
      ? setInterval(() => {
          if (document.visibilityState === "visible") {
            router.refresh()
          }
        }, REPEAT_MS)
      : undefined
    return () => {
      clearTimeout(firstCheck)
      clearInterval(interval)
    }
  }, [isLocked, repeat, router])
}
