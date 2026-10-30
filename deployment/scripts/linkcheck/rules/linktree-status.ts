import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "linktree",
  checker: "website",
  order: 1,
  links: "linktree pages",
  checks: "200 ok, 404 or 400 broken",
  applies: /^https?:\/\/(www\.)?linktr\.ee\/[^/?#]+\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H11: linktree answers 404 for a handle that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://linktr.ee/electricindigo",
    dead: "https://linktr.ee/fpprobe9x7q2nosuch",
  },
}

export default rule
