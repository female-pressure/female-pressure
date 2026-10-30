import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "mixcloud",
  checker: "website",
  order: 1,
  links: "mixcloud genre pages",
  checks: "200 ok, 404 or 400 broken",
  // genre pages only: everything else is mixcloud-oembed
  applies: /^https?:\/\/(www\.|m\.)?mixcloud\.com\/genres\/[^/?#]+\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  // rule H13: mixcloud answers 404 for a genre page that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.mixcloud.com/genres/melanie-flug/",
    dead: "https://www.mixcloud.com/genres/fp-probe-9x7q2nosuch/",
  },
}

export default rule
