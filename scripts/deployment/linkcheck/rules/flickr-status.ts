import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "flickr",
  checker: "website",
  order: 1,
  applies: /^https?:\/\/(www\.)?flickr\.com\/photos\/[^/?#]+\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H16: flickr answers 404 for a photostream that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.flickr.com/photos/cathylehnebach/",
    dead: "https://www.flickr.com/photos/fpprobe9x7q2nosuch/",
  },
}

export default rule
