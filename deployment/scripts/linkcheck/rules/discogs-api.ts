import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const shape = /^https?:\/\/(www\.)?discogs\.com\/(artist|label|release)\/(\d+)/

// the application's consumer key and secret; discogs answers 401 without them
// since 2026-12-02, so without both the rule fails its check and sits out
const key = process.env.DISCOGS_KEY
const secret = process.env.DISCOGS_SECRET
const auth =
  key && secret
    ? { authorization: `Discogs key=${key}, secret=${secret}` }
    : undefined

const rule: Rule = {
  medium: "discogs",
  checker: "api",
  order: 1,
  links: "discogs artist, label and release pages",
  checks:
    "asks the discogs api for the id, with the application's key and secret: 200 ok, 404 or 400 broken",
  applies: shape,
  mayConclude: "both",
  request: (link) => {
    const m = shape.exec(link)
    // artist -> api.discogs.com/artists/<id>, label -> labels, release -> releases
    return m
      ? { url: `https://api.discogs.com/${m[2]}s/${m[3]}`, headers: auth }
      : null
  },
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.discogs.com/artist/217199-Catarina-Pratter",
    dead: "https://www.discogs.com/artist/99999999999-Fpprobe",
  },
}

export default rule
