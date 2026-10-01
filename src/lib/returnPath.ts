import type { Route } from "next"

// same-site paths only, or the login page becomes an open redirect
export function safeReturnPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return null
  }
  return value
}

// set by the proxy: a layout has no other way to learn its url
export const PATHNAME_HEADER = "x-pathname"

// for a session that expired or was ended by an admin: session=ended makes the
// login page explain itself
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
