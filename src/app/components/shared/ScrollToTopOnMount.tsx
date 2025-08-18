"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export default function ScrollToTopOnMount() {
  const pathname = usePathname()

  useEffect(() => {
    if (
      typeof window !== "undefined"
        ? decodeURIComponent(window.location.hash)
        : null
    ) {
      return
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
