// where to send someone after they log in. only a same-site path is accepted —
// it must start with a single slash, so "//evil.example" and full urls, which
// would turn the login page into an open redirect, are refused
export function safeReturnPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return null
  }
  return value
}
