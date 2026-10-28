import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "youtube",
  checker: "website",
  order: 1,
  links: "youtube channels",
  checks: "200 ok, 404 or 400 broken",
  // channels: @handle, channel/<id>, user/<name>, c/<name> or a bare name.
  // videos and playlists are youtube-oembed
  applies:
    /^https?:\/\/(www\.|m\.)?youtube\.com\/(@[^/?#]+|(channel|user|c)\/[^/?#]+|(?!(watch|playlist|embed|shorts|results|feed)(\/|$))[\w-]+)(\/videos)?\/?$/,
  mayConclude: "both",
  request: (link) => ({ url: link, method: "HEAD" }),
  // rule H14: youtube answers 404 for a channel that does not exist
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.youtube.com/@ElineFleury",
    dead: "https://www.youtube.com/@fpprobe9x7q2nosuch",
  },
}

export default rule
