import type { Rule } from "../rule.ts"
import { bandcampTarget } from "../bandcamp.ts"

const rule: Rule = {
  medium: "bandcamp",
  checker: "website",
  order: 2,
  links: "every bandcamp page (an artist's front page is asked as /music)",
  checks: "broken on 404 or 410. can only say broken",
  applies: /^https?:\/\/([^/]+\.)?bandcamp\.com(\/|$)/,
  mayConclude: "dead",
  request: (link) => ({ url: bandcampTarget(link), method: "HEAD" }),
  // rule H5: bandcamp answers 404 for a page that does not exist, at every
  // level we ask. only a missing artist's bare root is sent to the signup page
  // instead, and a root is asked as /music
  judge: ({ status }) => ({
    result: status === 404 || status === 410 ? "dead" : null,
    evidence: String(status),
  }),
  testLinks: {
    alive: "https://femalepressure.bandcamp.com/",
    dead: "https://fpprobe9x7q2nosuch.bandcamp.com/",
  },
}

export default rule
