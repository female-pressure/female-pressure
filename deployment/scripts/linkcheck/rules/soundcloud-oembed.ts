import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

// the embed player names what it plays in its url parameter
const player = /^https?:\/\/w\.soundcloud\.com\/player\/?\?(.*&)?url=([^&#]+)/

const rule: Rule = {
  medium: "soundcloud",
  checker: "api",
  order: 1,
  links:
    "soundcloud profiles, tracks and playlists, also in the embed player; not short links, feeds or soundcloud's own pages",
  checks: "asks soundcloud's oEmbed service: 200 ok, 404 or 400 broken",
  // leaves out short links and rss feeds
  applies:
    /^https?:\/\/((www\.|m\.)?soundcloud\.com\/[^/?#]+|w\.soundcloud\.com\/player\/?\?(.*&)?url=)/,
  // soundcloud's own pages are no profile, track or playlist
  appliesNot: /^https?:\/\/(www\.|m\.)?soundcloud\.com\/pages\//,
  mayConclude: "both",
  request: (link) => {
    let target = link
    const inner = player.exec(link)?.[2]
    if (inner) {
      try {
        target = decodeURIComponent(inner)
      } catch {
        return null
      }
    }
    // oembed answers 404 for a trailing slash
    target = target.replace(/\/+(?=[?#]|$)/, "")
    return {
      url:
        "https://soundcloud.com/oembed?format=json&url=" +
        encodeURIComponent(target),
    }
  },
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://soundcloud.com/indigo",
    dead: "https://soundcloud.com/fp-probe-9x7q2nosuch",
  },
}

export default rule
