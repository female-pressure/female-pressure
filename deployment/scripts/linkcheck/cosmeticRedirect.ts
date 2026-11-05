/**
 * any admin may apply a redirect that only tidies the address (http to https,
 * www., trailing slash, letter case in the path): the server itself names the
 * new address. every other is a superadmin's (decided 2026-09-20). https to
 * http too, where only http works (2026-11-05)
 */
export const isCosmeticRedirect = (from: string, to: string): boolean => {
  let before: URL
  let after: URL
  try {
    before = new URL(from)
    after = new URL(to)
  } catch {
    return false
  }

  const web = (url: URL) =>
    url.protocol === "http:" || url.protocol === "https:"
  const schemeOk = web(before) && web(after)
  // URL lowercases the host and gives the default port as ""
  const host = (url: URL) => url.hostname.replace(/^www\./, "")
  const path = (url: URL) => url.pathname.replace(/\/$/, "").toLowerCase()

  return (
    schemeOk &&
    host(before) === host(after) &&
    before.port === after.port &&
    path(before) === path(after) &&
    before.search === after.search &&
    before.hash === after.hash
  )
}
