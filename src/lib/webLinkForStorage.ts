import { domainToUnicode } from "node:url"

import { decodeWebLink } from "@/lib/validation/validators"

/*
 * What we store is the decoded form: a unicode host and a percent-decoded
 * path. That is what the fp_admin.link domain describes, and what
 * fp_admin.urldecode() produces.
 *
 * Getting there takes two decoders, and they cannot share a file.
 * decodeWebLink does the percent half and has to stay in validators.ts,
 * because normalizeWebLink calls it in the browser. The punycode
 * half needs node:url's domainToUnicode — the WHATWG api, not the deprecated
 * punycode module, so no dependency — and node:url must never reach a client
 * bundle. Hence this file: server-only, and never imported from a client
 * component.
 *
 * urlValidator hands over normalizeWebLink's output, which is already decoded
 * apart from one case the browser cannot handle: a pasted xn-- domain, which it
 * lets through for this file to decode (the link domain refuses xn-- labels).
 * Anything that did not come through urlValidator is decoded the same way, both
 * halves, here at the model boundary, on the way in.
 *
 * No script rule: a host is decoded whatever it spells. The homograph case is
 * real (xn--80ak6aa92e.com reads as аррӏе.com in cyrillic) but refusing to
 * decode does not defend against it — on a profile the url is a hover title on
 * an icon, a plain ascii paypaI.com is just as convincing and entirely
 * unblocked, and the browser reveals the punycode in its own address bar on
 * arrival, which is where that check belongs. A script rule would cost every
 * greek, cyrillic or chinese member their real domain and buy nothing.
 * Decided 2026-09-03.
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

  // splice, rather than rebuild from parts, so nothing else about the string
  // can change on the way through. the host is the first thing after the
  // scheme, so the first occurrence is the right one. a value whose host is not
  // byte-identical to the parsed one is left exactly as it is.
  const at = link.indexOf(parsed.hostname)
  return at < 0
    ? link
    : link.slice(0, at) + unicodeHost + link.slice(at + parsed.hostname.length)
}

// the value a web link column is written with, from whatever urlValidator
// produced. both halves go the same way now, which is why the write path can
// no longer be described as "canonical": canonical here means decoded.
const webLinkForStorage = (url: string): string =>
  decodeWebLink(decodeWebLinkHost(url))

export { webLinkForStorage }
