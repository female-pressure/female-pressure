import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "x",
  checker: "api",
  order: 1,
  links: "x and twitter accounts",
  checks: "asks x's oEmbed service: 200 ok, 404 or 400 broken",
  applies: /^https?:\/\/(www\.)?(x|twitter)\.com\/\w+\/?$/,
  mayConclude: "both",
  // the profile page answers 200 for any name [2026-12-22]
  request: (link) => ({
    url: "https://publish.x.com/oembed?url=" + encodeURIComponent(link),
  }),
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://x.com/annexsounds",
    dead: "https://x.com/fpprobe9x7q2nosuch",
  },
}

export default rule
