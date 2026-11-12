"use client"

import type { MouseEvent } from "react"

// admin pages have their own target, after the admin header
const SkipLink = () => {
  // the header is fixed, so a scroll to the target would hide the h1 under it
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const target =
      document.getElementById("admin-content") ??
      document.getElementById("main")
    if (!target) {
      return
    }
    e.preventDefault()
    target.focus({ preventScroll: true })
  }

  return (
    <a href="#main" className="skipLink" onClick={handleClick}>
      skip to content
    </a>
  )
}

export default SkipLink
