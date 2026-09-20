/**
 * A redirect that only tidies the address, the same page reached another way:
 * http becomes https, "www." is added or dropped, a trailing slash is added or
 * dropped. On the member link queue any admin may apply those; every other
 * redirect is a superadmin's call [decided 2026-09-20].
 *
 * A change of letter case in the path is not cosmetic: paths are case-sensitive
 * in general, so /deriva and /Deriva can be two pages. https to http is not
 * cosmetic either. Used by the page to show the button and by the server to
 * refuse it, so the two cannot disagree.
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

  const schemeOk =
    before.protocol === after.protocol ||
    (before.protocol === "http:" && after.protocol === "https:")
  // URL lowercases the host and gives the default port as ""
  const host = (url: URL) => url.hostname.replace(/^www\./, "")
  const path = (url: URL) => url.pathname.replace(/\/$/, "")

  return (
    schemeOk &&
    host(before) === host(after) &&
    before.port === after.port &&
    path(before) === path(after) &&
    before.search === after.search &&
    before.hash === after.hash
  )
}
