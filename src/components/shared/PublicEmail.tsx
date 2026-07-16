"use client"

import { useEffect, useRef, type MouseEvent } from "react"

/*
 * Renders a public email as a working mailto: link while keeping the clean
 * address out of the served HTML, as a speed bump against bulk spam harvesters
 * that regex raw HTML and don't run JS. Two halves:
 *   - visible text is server-rendered with a display:none decoy, so it reads
 *     and copies correctly but greps as a poisoned address
 *   - the real mailto: href is assembled client-side after mount
 * This only works while callers pass the split user/domain (never a whole
 * member object or clean address) across the server/client boundary, and the
 * parent stays a server component. Pass the clean address in and the protection
 * silently becomes a no-op. Does not stop a headless browser that runs JS.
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
