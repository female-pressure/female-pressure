"use client"

import { useEffect, useRef, type MouseEvent } from "react"

/*
 * A working mailto: link whose clean address is not in the served html — a
 * speed bump against bulk harvesters, which regex the html and run no js. The
 * visible text carries a display:none decoy, so it reads and copies correctly
 * but greps as a poisoned address, and the real href is assembled in the
 * browser.
 *
 * It holds only while callers pass the split user/domain across the boundary,
 * never a whole address: hand it a clean one and the protection is silently a
 * no-op. A headless browser that runs js is not stopped either way.
 */

interface Props {
  user: string
  domain: string
  className?: string
}

const PublicEmail = ({ user, domain, className }: Props) => {
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.href = `mailto:${user}@${domain}`
    }
  }, [user, domain])

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.location.href = `mailto:${user}@${domain}`
  }

  return (
    <a ref={ref} className={className} href="mailto:" onClick={handleClick}>
      {user}
      <span style={{ display: "none" }}>nospam</span>@{domain}
    </a>
  )
}

export default PublicEmail
