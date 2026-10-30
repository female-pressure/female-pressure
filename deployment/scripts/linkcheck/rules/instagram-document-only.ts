import type { Rule } from "../rule.ts"
import { instagramProfile, policies } from "../instagram.ts"

const rule: Rule = {
  medium: "instagram",
  checker: "website",
  order: 2,
  links: "instagram profiles",
  checks:
    "broken when the profile answers 200 with only the document-policy header. can only say broken",
  applies: instagramProfile,
  mayConclude: "dead",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H10: a profile that does not exist carries document-policy alone
  judge: (answer) => {
    const seen = policies(answer)
    return {
      result: seen === "d" ? "dead" : null,
      evidence: seen ?? "login page or not 200",
    }
  },
  testLinks: {
    alive: "https://www.instagram.com/femalepressure_official/",
    dead: "https://www.instagram.com/fpprobe9x7q2nosuch/",
  },
}

export default rule
