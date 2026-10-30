import type { Rule } from "../rule.ts"

const rule: Rule = {
  medium: "linkedin",
  checker: "website",
  order: 1,
  links: "linkedin profiles",
  checks:
    "a public profile answers 200: ok. hidden and missing profiles both answer 999, so it can only say ok",
  applies: /^https?:\/\/(www\.)?linkedin\.com\/in\/[^/?#]+\/?$/,
  mayConclude: "alive",
  // a HEAD gets 405 whatever the profile
  request: (link) => ({ url: link }),
  // rule H18: a public profile answers 200. a hidden or missing one 999 alike
  judge: ({ status }) => ({
    result: status === 200 ? "alive" : null,
    evidence: String(status),
  }),
  testLinks: {
    alive: "https://www.linkedin.com/in/williamhgates/",
    dead: "https://www.linkedin.com/in/fpprobe9x7q2nosuch/",
  },
}

export default rule
