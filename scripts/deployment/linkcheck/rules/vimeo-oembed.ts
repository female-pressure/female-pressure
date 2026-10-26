import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "vimeo",
  checker: "api",
  order: 1,
  // videos only. profiles are vimeo-profile-status
  applies:
    /^https?:\/\/((www\.)?vimeo\.com\/(channels\/[^/?#]+\/|groups\/[^/?#]+\/videos\/)?|player\.vimeo\.com\/video\/)\d+(?=$|[/?#])/,
  mayConclude: "both",
  request: (link) => ({
    url: "https://vimeo.com/api/oembed.json?url=" + encodeURIComponent(link),
  }),
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://vimeo.com/126111893",
    dead: "https://vimeo.com/999999999999",
  },
}

export default rule
