import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

// profiles only: a post can be gone while its account lives
const shape = /^https?:\/\/(www\.)?bsky\.app\/profile\/([^/?#]+)\/?$/

const rule: Rule = {
  medium: "bluesky",
  checker: "api",
  order: 1,
  links: "bluesky profiles by handle, not posts",
  checks: "asks bluesky's api for the handle: 200 ok, 404 or 400 broken",
  applies: shape,
  // a did is not a handle
  appliesNot: /\/profile\/did:/,
  mayConclude: "both",
  request: (link) => {
    const m = shape.exec(link)
    return m
      ? {
          url: `https://public.api.bsky.app/xrpc/com.atproto.identity.resolveHandle?handle=${encodeURIComponent(m[2])}`,
        }
      : null
  },
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://bsky.app/profile/femalepressure.bsky.social",
    dead: "https://bsky.app/profile/fpprobe9x7q2nosuch.bsky.social",
  },
}

export default rule
