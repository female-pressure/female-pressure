import { finalUrl, sameHost } from "../probe.ts"
import type { Rule } from "../rule.ts"

const isRoot = (url: string) => /^https?:\/\/[^/?#]+\/?([?#]|$)/.test(url)

// rules H1 to H3: the answer decides only on a host that answers 404 for a page
// that was never there. the host's verdict comes from linkcheck_hosts. GET, as
// the probe asked: some servers answer HEAD with 404 for a live page. a 200
// reached on another host, or on the homepage from a link with a path, is no
// proof: a lapsed domain or a removed page redirects like that
const rule: Rule = {
  medium: null,
  checker: "host",
  order: 1,
  applies: /^https?:\/\//,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  judge: ({ status, hops }, link, host) => {
    const landed = finalUrl(link, hops)
    const elsewhere = !sameHost(link, landed)
    const homepage = !elsewhere && !isRoot(link) && isRoot(landed)
    return {
      result:
        host !== "strict"
          ? null
          : status === 200 && !elsewhere && !homepage
            ? "alive"
            : status === 404 || status === 410
              ? "dead"
              : null,
      evidence: `${status} ${host}${elsewhere ? " elsewhere" : homepage ? " homepage" : ""}`,
    }
  },
  testLinks: {
    alive: "https://www.indigo-inc.at/",
    dead: "https://www.indigo-inc.at/fp-probe-9x7q2nosuch",
  },
}

export default rule
