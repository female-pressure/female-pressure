import type { Rule } from "../rule.ts"
import { instagramProfile, policies } from "../instagram.ts"

const rule: Rule = {
  medium: "instagram",
  checker: "website",
  order: 1,
  links: "instagram profiles",
  checks:
    "ok when the profile answers 200 with all three policy headers. can only say ok. not from the server: instagram sends it to the login page",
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
