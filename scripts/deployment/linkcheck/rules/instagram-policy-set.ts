import type { Rule } from "../rule.ts"
import { instagramProfile, policies } from "../instagram.ts"

const rule: Rule = {
  medium: "instagram",
  checker: "website",
  order: 1,
  applies: instagramProfile,
  mayConclude: "alive",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H9: a profile that exists carries all three policy headers
  judge: (answer) => {
    const seen = policies(answer)
    return {
      result: seen === "dpc" ? "alive" : null,
      evidence: seen ?? "login page or not 200",
    }
  },
  testLinks: {
    alive: "https://www.instagram.com/femalepressure_official/",
    dead: "https://www.instagram.com/fpprobe9x7q2nosuch/",
  },
}

export default rule
