import type { Rule } from "../rule.ts"

const rule: Rule = {
  medium: "facebook",
  checker: "website",
  order: 1,
  links: "every facebook link",
  checks:
    "ok when the answer carries a header only existing pages carry. can only say ok",
  applies: /^https?:\/\/(www\.|m\.)?facebook\.com\//,
  mayConclude: "alive",
  request: (link) => ({ url: link }),
  // rule H8: a page that exists carries this header, on the login redirect or
  // on the page itself. a dead, restricted or invented one does not
  judge: ({ hops }) => {
    const seen = hops.some((hop) =>
      hop.headers.has("content-security-policy-report-only")
    )
    return {
      result: seen ? "alive" : null,
      evidence: seen ? "csp" : "no csp",
    }
  },
  testLinks: {
    alive: "https://www.facebook.com/groups/WoNoMute/",
    dead: "https://www.facebook.com/fpprobe9x7q2nosuch",
  },
}

export default rule
