import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "soundcloud",
  checker: "website",
  order: 1,
  links: "soundcloud profiles only (a missing track answers 200)",
  checks: "200 ok, 404 or 400 broken",
  // profiles only: a track that does not exist answers 200
  applies: /^https?:\/\/(www\.|m\.)?soundcloud\.com\/[^/?#]+\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H12: soundcloud answers 404 for a profile that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://soundcloud.com/indigo",
    dead: "https://soundcloud.com/fp-probe-9x7q2nosuch",
  },
}

export default rule
