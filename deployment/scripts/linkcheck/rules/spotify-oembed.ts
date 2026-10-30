import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "spotify",
  checker: "api",
  order: 1,
  links: "every spotify link",
  checks: "asks spotify's oEmbed service: 200 ok, 404 or 400 broken",
  applies: /^https?:\/\/open\.spotify\.com\/./,
  mayConclude: "both",
  request: (link) => ({
    url: "https://open.spotify.com/oembed?url=" + encodeURIComponent(link),
  }),
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://open.spotify.com/artist/0IkxZ9MPOtDtDGq8oJW7pu",
    dead: "https://open.spotify.com/artist/0fpprobe9x7q2nosuch000",
  },
}

export default rule
