import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "mixcloud",
  checker: "api",
  order: 1,
  links: "mixcloud profiles and shows, not genre pages",
  checks: "asks mixcloud's oEmbed service: 200 ok, 404 or 400 broken",
  applies: /^https?:\/\/(www\.|m\.)?mixcloud\.com\/[^/?#]+/,
  // genre pages are mixcloud-marker
  appliesNot: /^https?:\/\/[^/]+\/genres\//,
  mayConclude: "both",
  request: (link) => ({
    url:
      "https://app.mixcloud.com/oembed/?format=json&url=" +
      encodeURIComponent(link),
  }),
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.mixcloud.com/christin-light/",
    dead: "https://www.mixcloud.com/fp-probe-9x7q2nosuch/",
  },
}

export default rule
