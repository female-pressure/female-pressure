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
      const el = window.document.querySelector(".main")
      if (!el) return
      window.scrollBy(0, parseInt(window.getComputedStyle(el).marginTop) * -1) // Adjust for header height
      return
    }
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
