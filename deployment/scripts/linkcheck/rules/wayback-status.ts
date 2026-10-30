import { finalUrl, sameTarget } from "../probe.ts"
import type { Rule } from "../rule.ts"

// web.archive.org/web/<date>[suffix]/<address>: a saved copy of <address>
const copy =
  /^https?:\/\/web\.archive\.org\/web\/(\d{1,14})(?:[a-z]{2}_)?\/(.+)$/i

const partsOf = (url: string) => {
  const match = copy.exec(url)
  return match ? { date: match[1] ?? "", address: match[2] ?? "" } : null
}

const rule: Rule = {
  // the links carry no medium
  medium: "",
  checker: "website",
  order: 1,
  links: "saved copies on web.archive.org",
  checks:
    "200 for a copy of the same address ok, also from a nearby date; 404 or 410 broken (never saved)",
  applies: copy,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  // a date without an exact copy is sent on with a 302 to the nearest one;
  // an address never saved answers 404. the availability api answered 429 to
  // the first request [2026-10-28]
  judge: ({ status, hops }, link) => {
    const asked = partsOf(link)
    const landed = partsOf(finalUrl(link, hops))
    const same =
      !!asked && !!landed && sameTarget(asked.address, landed.address)
    const first = hops[0]?.status ?? status
    return {
      result:
        status === 200 && same
          ? "alive"
          : first === 404 || first === 410
            ? "dead"
            : null,
      evidence: !landed
        ? `${status} outside the archive`
        : !same
          ? `${status} other address: ${landed.address}`
          : landed.date !== asked?.date
            ? `${status} copy of ${landed.date}`
            : String(status),
    }
  },
  testLinks: {
    alive:
      "https://web.archive.org/web/20200815102546/https://www.malmoe.org/2018/06/08/feminist-amplitude/",
    dead: "https://web.archive.org/web/2019/https://fpprobe9x7q2nosuch.at/",
  },
}

export default rule
