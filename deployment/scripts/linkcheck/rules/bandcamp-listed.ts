import type { Rule } from "../rule.ts"

// the album page itself is behind a bot check, the artist's /music page is
// not [2026-10-31]
const album = /^https?:\/\/([a-z0-9-]+)\.bandcamp\.com\/album\/([^/?#]+)/i

const rule: Rule = {
  medium: "bandcamp",
  checker: "website",
  order: 3,
  links: "bandcamp album pages",
  checks:
    "loads the artist's /music page: ok when the album is listed there. can only say ok: an album can be hidden from the list",
  applies: album,
  mayConclude: "alive",
  request: (link) => {
    const m = album.exec(link)
    return m ? { url: `https://${m[1]}.bandcamp.com/music` } : null
  },
  // a label's later releases are only in the page's embedded data, as
  // &quot;/album/<name>&quot;
  judge: ({ status, body }, link) => {
    const name = (album.exec(link)?.[2] ?? "").replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    )
    const listed =
      status === 200 &&
      !!name &&
      new RegExp(`/album/${name}(["?#]|&quot;)`, "i").test(body)
    return {
      result: listed ? "alive" : null,
      evidence: listed ? "listed" : `${status} not listed`,
    }
  },
  testLinks: {
    alive: "https://amelieduchow.bandcamp.com/album/tonstich",
    dead: "https://amelieduchow.bandcamp.com/album/fp-probe-9x7q2nosuch",
  },
}

export default rule
