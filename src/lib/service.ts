import type { MediaDomain } from "@/interfaces/models/mediaDomain"

// the host as set_web_link_sm reads it
const hostPattern = /https?:\/\/((?:[a-zA-Z0-9.-]|\P{ASCII})+)/u

// by code point, like postgres reverse()
const reverse = (value: string) => Array.from(value).reverse().join("")

/**
 * a copy of the rule in set_web_link_sm: the rightmost domain part matching
 * whole host labels counts if it ends the host or stands before the TLD or a
 * short eTLD such as co.uk
 */
const detectServiceFromUrl = (url: string, domains: MediaDomain[]): string => {
  const host = hostPattern.exec(url)?.[1]
  if (!host) {
    return "web"
  }
  const search = `.${reverse(host)}.`
  let best: { smName: string; index: number } | undefined
  for (const { smName, domPart } of domains) {
    const index = search.indexOf(`.${reverse(domPart)}.`)
    if (index >= 0 && (!best || index < best.index)) {
      best = { smName, index }
    }
  }
  if (!best) {
    return "web"
  }
  // the labels right of the match, TLD first
  const labels = best.index > 0 ? search.slice(1, best.index).split(".") : []
  if (
    labels.length > 2 ||
    (labels.length === 2 && Array.from(labels[1]).length > 4)
  ) {
    return "web"
  }
  return best.smName
}

export { detectServiceFromUrl }
