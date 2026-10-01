import { domainToUnicode } from "node:url"

import { decodeWebLink } from "@/lib/validation/validators"

/*
 * stored links are decoded (unicode host, percent-decoded path), as
 * fp_admin.urldecode() produces. the percent half stays in validators.ts for
 * the browser; the host half needs node:url, which must not reach a client.
 *
 * no script rule: homographs are real, but refusing to decode is no defence (an
 * ascii lookalike is as convincing, and the browser shows punycode on arrival),
 * and it would cost greek, cyrillic and chinese members their real domain.
 * decided 2026-09-03
 */
const decodeWebLinkHost = (link: string): string => {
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

  // spliced, not rebuilt, so nothing else can change on the way through; a
  // host not byte-identical to the parsed one is left alone
  const at = link.indexOf(parsed.hostname)
  return at < 0
    ? link
    : link.slice(0, at) + unicodeHost + link.slice(at + parsed.hostname.length)
}

const webLinkForStorage = (url: string): string =>
  decodeWebLink(decodeWebLinkHost(url))

export { webLinkForStorage }
