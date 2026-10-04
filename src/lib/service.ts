import type { MediaDomain } from "@/interfaces/models/mediaDomain"

// the host as set_web_link_sm reads it
const hostPattern = /^https?:\/\/([A-Za-z0-9.-]+)/

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/**
 * as names.web_link_sm stores it: a domain part matching whole host labels,
 * the rightmost winning, so a domain beats a subdomain. stricter than the
 * trigger so far, which takes any match and reads a part's dots as regex
 */
const detectServiceFromUrl = (url: string, domains: MediaDomain[]): string => {
  const host = hostPattern.exec(url)?.[1]
  if (!host) {
    return "web"
  }
  let best: { smName: string; end: number } | undefined
  for (const { smName, domPart } of domains) {
    // the last occurrence, should a part appear twice
    const match = [
      ...host.matchAll(
        new RegExp(`(^|\\.)${escapeRegExp(domPart)}(?=\\.|$)`, "g")
      ),
    ].at(-1)
    if (!match) {
      continue
    }
    const end = match.index + match[0].length
    if (!best || end > best.end) {
      best = { smName, end }
    }
  }
  return best?.smName ?? "web"
}

export { detectServiceFromUrl }
