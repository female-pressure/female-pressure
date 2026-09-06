import { domainToUnicode } from "node:url"

/*
 * What we store is canonical. urlValidator has normalize: true, so the WHATWG
 * parser punycodes an internationalised host on the way in and münchen.de is
 * written as xn--mnchen-3ya.de. That is right for storage — the database's
 * UNIQUE (member_id, name_type, web_link) index compares the stored string —
 * and unreadable for the member looking at their own profile.
 *
 * So the host is decoded again here, at the boundary where a profile leaves the
 * model. Storage is untouched, and so is duplicate detection: urlKey runs a
 * value through urlValidator first, which punycodes it back.
 *
 * node:url's domainToUnicode is the WHATWG api — not the deprecated punycode
 * module — so this needs no dependency. It is server-only, which is why this
 * file must never be imported from a client component.
 *
 * No script rule: a host is decoded whatever it spells. The homograph case is
 * real (xn--80ak6aa92e.com reads as аррӏе.com in cyrillic) but refusing to
 * decode does not defend against it here — on a profile the url is a hover
 * title on an icon, a plain ascii paypaI.com is just as convincing and entirely
 * unblocked, and the browser reveals the punycode in its own address bar on
 * arrival, which is where that check belongs. A script rule would cost every
 * greek, cyrillic or chinese member their real domain and buy nothing.
 * Decided 2026-09-03.
 */
const displayWebLink = (link: string): string => {
  let parsed
  try {
    parsed = new URL(link)
  } catch {
    return link
  }

  const unicodeHost = domainToUnicode(parsed.hostname)
  if (!unicodeHost || unicodeHost === parsed.hostname) {
    return link
  }

  // splice, rather than rebuild from parts, so nothing else about the stored
  // string can change on the way through. the host is the first thing after the
  // scheme, so the first occurrence is the right one. a value whose host is not
  // byte-identical to the parsed one — an un-normalised legacy row is left
  // exactly as it is.
  const at = link.indexOf(parsed.hostname)
  return at < 0
    ? link
    : link.slice(0, at) + unicodeHost + link.slice(at + parsed.hostname.length)
}

const decodeRows = (rows: unknown, key: "url" | "web_link") =>
  Array.isArray(rows)
    ? rows.map((row) => {
        const value = (row as Record<string, unknown>)[key]
        return typeof value === "string"
          ? { ...(row as object), [key]: displayWebLink(value) }
          : row
      })
    : rows

// every web link on a profile row: links, affiliation urls, booking contacts.
// anything that is not an array of rows (null, or a Restricted marker) passes
// through untouched.
const displayProfileWebLinks = <T>(row: T): T => {
  const fields = row as Record<string, unknown>
  return {
    ...fields,
    links: decodeRows(fields.links, "url"),
    affiliations: decodeRows(fields.affiliations, "url"),
    booking: decodeRows(fields.booking, "web_link"),
  } as T
}

export { displayWebLink, displayProfileWebLinks }
