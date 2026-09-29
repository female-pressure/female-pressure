import type { MediaDomain } from "@/interfaces/models/mediaDomain"

// the host as set_web_link_sm reads it
const hostPattern = /^https?:\/\/([A-Za-z0-9.-]+)/

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/**
 * The medium of a link, as the database stores it in names.web_link_sm: a
 * domain part that is a whole part of the host [start, end, or between dots].
 * When several match, the one furthest right wins, the domain before a
 * subdomain [soundcloud.github.io is github]. web for anything else. Unlike
 * the trigger so far, which takes any match and reads the dots of a domain
 * part as regex.
 */
const detectServiceFromUrl = (url: string, domains: MediaDomain[]): string => {
  const host = hostPattern.exec(url)?.[1]
  if (!host) {
    return "web"
  }
  let best: { name: string; end: number } | undefined
  for (const { name, domPart } of domains) {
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
      best = { name, end }
    }
  }
  return best?.name ?? "web"
}

export { detectServiceFromUrl }
