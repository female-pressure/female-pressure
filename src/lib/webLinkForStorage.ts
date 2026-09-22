import { domainToUnicode } from "node:url"

import { decodeWebLink } from "@/lib/validation/validators"

/*
 * Stored links are decoded: a unicode host and a percent-decoded path, which is
 * what fp_admin.link describes and fp_admin.urldecode() produces.
 *
 * That takes two decoders, in two files. decodeWebLink does the percent half
 * and stays in validators.ts, where normalizeWebLink calls it in the browser.
 * The punycode half needs node:url's domainToUnicode, which must never reach a
 * client bundle — hence this server-only file.
 *
 * urlValidator hands over normalizeWebLink's output, decoded apart from a
 * pasted xn-- domain, which the browser cannot handle and this file decodes.
 * Anything not coming through urlValidator is decoded here, both halves.
 *
 * No script rule: a host is decoded whatever it spells. Homographs are real
 * [xn--80ak6aa92e.com reads as аррӏе.com] but refusing to decode is no defence
 * — a plain ascii paypaI.com is as convincing and entirely unblocked, and the
 * browser shows the punycode in its address bar on arrival, which is where
 * that check belongs. A script rule would cost greek, cyrillic and chinese
 * members their real domain. Decided 2026-09-03.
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

  // spliced rather than rebuilt from parts, so nothing else can change on the
  // way through; the host is the first thing after the scheme, and a value
  // whose host is not byte-identical to the parsed one is left alone
  const at = link.indexOf(parsed.hostname)
  return at < 0
    ? link
    : link.slice(0, at) + unicodeHost + link.slice(at + parsed.hostname.length)
}

// what a web link column is written with: both halves decoded, so the write
// path is decoded rather than canonical
const webLinkForStorage = (url: string): string =>
  decodeWebLink(decodeWebLinkHost(url))

export { webLinkForStorage }
