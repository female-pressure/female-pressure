import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "behance",
  checker: "api",
  order: 1,
  links: "behance profiles, not galleries",
  checks: "asks behance's oEmbed service: 200 ok, 404 or 400 broken",
  // profiles only: galleries were never probed
  applies: /^https?:\/\/(www\.)?behance\.net\/[^/?#]+\/?$/,
  mayConclude: "both",
  request: (link) => ({
    url:
      "https://www.behance.net/services/oembed?url=" + encodeURIComponent(link),
  }),
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.behance.net/artemeditativa",
    dead: "https://www.behance.net/fpprobe9x7q2nosuch",
  },
}

export default rule
