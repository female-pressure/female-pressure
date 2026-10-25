import type { Rule } from "../rule.ts"

// rules H1 to H3: the answer decides only on a host that answers 404 for a page
// that was never there. the host's verdict comes from linkcheck_hosts. GET, as
// the probe asked: some servers answer HEAD with 404 for a live page
const rule: Rule = {
  medium: null,
  checker: "host",
  order: 1,
  applies: /^https?:\/\//,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  judge: ({ status }, _link, host) => ({
    result:
      host !== "strict"
        ? null
        : status === 200
          ? "alive"
          : status === 404 || status === 410
            ? "dead"
            : null,
    evidence: `${status} ${host}`,
  }),
  testLinks: {
    alive: "https://www.indigo-inc.at/",
    dead: "https://www.indigo-inc.at/fp-probe-9x7q2nosuch",
  },
}

export default rule
