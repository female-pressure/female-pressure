import type { Rule } from "../rule.ts"
import { sentToTypo, wordpressShape } from "../wordpress.ts"

const rule: Rule = {
  medium: "wordpress",
  checker: "website",
  order: 1,
  applies: wordpressShape,
  mayConclude: "dead",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H6: a blog that does not exist goes to the typo page, a page that does
  // not exist on a live blog answers 404
  judge: ({ status, hops }) => {
    const typo = sentToTypo(hops)
    return {
      result: typo || status === 404 || status === 410 ? "dead" : null,
      evidence: typo ? "typo page" : String(status),
    }
  },
  testLinks: {
    alive:
      "https://blogderjugendkulturen.wordpress.com/2016/01/29/ctm-seismographic-sounds-rojava/",
    dead: "https://fpprobe9x7q2nosuch.wordpress.com/",
  },
}

export default rule
