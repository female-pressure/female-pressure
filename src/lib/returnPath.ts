import type { Route } from "next"

// where to send someone after they log in. only a same-site path is accepted —
// it must start with a single slash, so "//evil.example" and full urls, which
// would turn the login page into an open redirect, are refused
export function safeReturnPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return null
  }
  return value
}

// the header the proxy puts the requested path into, so a layout can build a
// ?next= for it. a layout has no other way to learn the url
export const PATHNAME_HEADER = "x-pathname"

// the login url for a session that was there and is gone: expired, or ended by
// an admin. session=ended is what makes the login page explain itself, and the
// path, when there is one, brings them back afterwards
export function endedSessionLoginUrl(
  pathname: string | null | undefined
): Route {
  const next = safeReturnPath(pathname)
  return (
    next
      ? `/member/login?session=ended&next=${encodeURIComponent(next)}`
      : "/member/login?session=ended"
  ) as Route
}
