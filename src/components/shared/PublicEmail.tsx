"use client"

import { useEffect, useRef, type MouseEvent } from "react"

// keeps the clean address out of the served html: a speed bump against
// harvesters that regex the html and run no js. a display:none decoy poisons
// the visible text for grep, and the href is assembled in the browser. holds
// only while callers pass the split user/domain, never a whole address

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
