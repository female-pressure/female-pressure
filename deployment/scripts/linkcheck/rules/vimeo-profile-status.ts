import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "vimeo",
  checker: "website",
  order: 1,
  links: "vimeo profiles",
  checks: "200 ok, 404 or 400 broken",
  // profiles: a name, which starts with a letter. videos are vimeo-oembed
  applies: /^https?:\/\/(www\.)?vimeo\.com\/[A-Za-z][\w.-]*(\/videos)?\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H15: vimeo answers 404 for a profile that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://vimeo.com/albagcorral",
    dead: "https://vimeo.com/fpprobe9x7q2nosuch",
  },
}

export default rule
