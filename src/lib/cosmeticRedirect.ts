/**
 * A redirect that only tidies the address — http to https, "www." added or
 * dropped, a trailing slash added or dropped — so the same page is reached
 * another way. Any admin may apply those; every other redirect is a
 * superadmin's [decided 2026-09-20].
 *
 * A change of letter case is not cosmetic: paths are case-sensitive, so
 * /deriva and /Deriva can be two pages. https to http is not either. The page
 * shows the button by this and the server refuses by it, so they agree.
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
