import { finalUrl } from "../probe.ts"
import type { Rule } from "../rule.ts"

const profile = /^https?:\/\/(?:www\.)?reverbnation\.com\/([^/?#]+)\/?$/i

// the profile name, wherever on reverbnation the answer came from
function nameOn(url: string): string | null {
  try {
    const { hostname, pathname } = new URL(url)
    const onSite = /(^|\.)reverbnation\.com$/i.test(hostname)
    const name = /^\/([^/]+)\/?$/.exec(pathname)?.[1]
    return onSite && name ? name.toLowerCase() : null
  } catch {
    return null
  }
}

const rule: Rule = {
  medium: "reverbnation",
  checker: "website",
  order: 1,
  links: "reverbnation profiles",
  checks:
    "200 for the same profile, also after a redirect to legacy.reverbnation.com, ok; 404 or 410 broken",
  applies: profile,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  // 404 for a profile that does not exist, on www and on legacy alike; many
  // profiles are sent on with a 302 to legacy.reverbnation.com [2026-10-27]
  judge: ({ status, hops }, link) => {
    const landed = finalUrl(link, hops)
    const moved = landed !== link ? ` ${new URL(landed).hostname}` : ""
    const same = nameOn(landed) !== null && nameOn(landed) === nameOn(link)
    return {
      result:
        status === 200 && same
          ? "alive"
          : status === 404 || status === 410
            ? "dead"
            : null,
      evidence: `${status}${moved}`,
    }
  },
  testLinks: {
    alive: "https://www.reverbnation.com/cae",
    dead: "https://www.reverbnation.com/fp-probe-9x7q2nosuch",
  },
}

export default rule
