"use client"

import type { Route } from "next"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

// anchors of the old fempress.html that now have their own page
const TARGETS: Record<string, Route> = {
  "#EVENTS": "/events",
  "#LINKS": "/links",
}

export default function FempressAnchorRedirect() {
  const router = useRouter()

  useEffect(() => {
    const target = TARGETS[window.location.hash.toUpperCase()]
    if (target) {
      router.replace(target)
    }
  }, [router])
  return null
}
