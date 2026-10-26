import type { Rule } from "../rule.ts"
import { sentToTypo, wordpressShape } from "../wordpress.ts"

const rule: Rule = {
  medium: "wordpress",
  checker: "website",
  order: 2,
  applies: wordpressShape,
  mayConclude: "alive",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H7: wordpress answers 404 for a missing page, so a 200 decides -
  // unless it is the typo page's
  judge: ({ status, hops }) => {
    const typo = sentToTypo(hops)
    return {
      result: status === 200 && !typo ? "alive" : null,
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
