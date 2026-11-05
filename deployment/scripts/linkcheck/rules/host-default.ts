import { finalUrl, firstAnswer, sameHost, sameTarget } from "../probe.ts"
import type { Rule } from "../rule.ts"

const isRoot = (url: string) => /^https?:\/\/[^/?#]+\/?([?#]|$)/.test(url)

// rules H1 to H3: the answer decides only on a host whose answer for a page
// that was never there is known: 404 (strict), or a redirect to one fixed
// target (redirect). on a redirect host a link with a path sent to that target
// is dead.
// the host's verdict comes from linkcheck_hosts. GET, as the probe asked: some
// servers answer HEAD with 404 for a live page. a 200 reached on another host,
// or on the homepage from a link with a path, is no proof: a lapsed domain or a
// removed page redirects like that
const rule: Rule = {
  medium: null,
  checker: "host",
  order: 1,
  links: "every link no other rule is for",
  checks:
    "decides only on a host with a known verdict (strict or redirect): 200 on the same host and not the homepage ok, 404 or 410 broken; on a redirect host a link sent to the host's fixed target broken; a host name that no longer exists broken; a link that cannot connect but works with the other protocol (http or https) broken, that address offered as the new link; an http link that works gets its https address offered where that works too",
  applies: /^https?:\/\//,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  judge: ({ status, hops }, link, { verdict, target }) => {
    const landed = finalUrl(link, hops)
    const elsewhere = !sameHost(link, landed)
    const homepage = !elsewhere && !isRoot(link) && isRoot(landed)
    const first = firstAnswer(link, hops)
    const toTarget =
      verdict === "redirect" &&
      !!target &&
      !isRoot(link) &&
      !!first?.location &&
      (sameTarget(first.location, target) || sameTarget(landed, target))
    const trusted = verdict === "strict" || verdict === "redirect"
    return {
      result: !trusted
        ? null
        : toTarget
          ? "dead"
          : status === 200 && !elsewhere && !homepage
            ? "alive"
            : status === 404 || status === 410
              ? "dead"
              : null,
      evidence: `${status} ${verdict}${toTarget ? " target" : elsewhere ? ` elsewhere: ${landed}` : homepage ? " homepage" : ""}`,
    }
  },
  // a name that does not exist, on both tries: an expired domain, a deleted
  // blog. not a temporary dns error (EAI_AGAIN), not a host reached by redirect
  judgeFailure: ({ message, hops }) =>
    hops.length === 0 && /getaddrinfo ENOTFOUND/.test(message)
      ? { result: "dead", evidence: "host not found" }
      : { result: null },
  testLinks: {
    alive: "https://www.indigo-inc.at/",
    dead: "https://www.indigo-inc.at/fp-probe-9x7q2nosuch",
  },
}

export default rule
