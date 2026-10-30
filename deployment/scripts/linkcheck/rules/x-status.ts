import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "x",
  checker: "website",
  order: 1,
  links: "x and twitter accounts",
  checks: "200 ok, 404 or 400 broken",
  applies: /^https?:\/\/(www\.)?(x|twitter)\.com\/\w+\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  // rule H17: x answers 404 for an account that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://x.com/annexsounds",
    dead: "https://x.com/fpprobe9x7q2nosuch",
  },
}

export default rule
