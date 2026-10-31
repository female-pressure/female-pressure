import type { Rule } from "../rule.ts"
import { bandcampTarget, bare } from "../bandcamp.ts"
import { isChallenge } from "../judge.ts"

const rule: Rule = {
  medium: "bandcamp",
  checker: "website",
  order: 1,
  links: "every bandcamp page (an artist's front page is asked as /music)",
  checks:
    "ok when the page answers 200 and names itself as its own address. can only say ok",
  applies: /^https?:\/\/([^/]+\.)?bandcamp\.com(\/|$)/,
  mayConclude: "alive",
  request: (link) => ({ url: bandcampTarget(link), method: "HEAD" }),
  // rule H4: a page that exists names itself in its link header. an artist
  // with one release is redirected from /music to it
  judge: ({ status, headers, hops }, link) => {
    const asked = bandcampTarget(link)
    const served = hops[hops.length - 2]?.location ?? asked
    const canonical = /<([^>]+)>;\s*rel="?canonical/.exec(
      headers.get("link") ?? ""
    )?.[1]
    const own =
      canonical !== undefined &&
      bare(canonical) === bare(served) &&
      bare(served).split("/")[0] === bare(asked).split("/")[0]
    return {
      result: status === 200 && own ? "alive" : null,
      evidence: isChallenge({ hops })
        ? `${status} bot check`
        : `${status} ${canonical ?? "no canonical"}`,
    }
  },
  testLinks: {
    alive: "https://femalepressure.bandcamp.com/",
    dead: "https://fpprobe9x7q2nosuch.bandcamp.com/",
  },
}

export default rule
