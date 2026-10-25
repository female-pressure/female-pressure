import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

// accounts only: repositories and github.io pages are not users
const shape = /^https?:\/\/(www\.)?github\.com\/([^/?#]+)\/?$/

const rule: Rule = {
  medium: "github",
  checker: "api",
  order: 1,
  applies: shape,
  mayConclude: "both",
  request: (link) => {
    const m = shape.exec(link)
    return m ? { url: `https://api.github.com/users/${m[2]}` } : null
  },
  // keyless calls are rate limited by the hour: a refusal concludes nothing
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://github.com/torvalds",
    dead: "https://github.com/fpprobe9x7q2nosuch",
  },
}

export default rule
