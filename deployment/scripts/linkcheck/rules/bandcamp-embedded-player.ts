import type { Rule } from "../rule.ts"

// album embeds, the only kind in our sources
const shape = /^https?:\/\/bandcamp\.com\/EmbeddedPlayer\/album=(\d+)/

const rule: Rule = {
  medium: "bandcamp",
  checker: "website",
  order: 0,
  links: "album players embedded from bandcamp",
  checks:
    "loads the player: no player data means broken, the album's own id means ok (the player answers 200 for any id)",
  applies: shape,
  mayConclude: "both",
  request: (link) => ({ url: link }),
  // the player answers 200 for any id. a real album's page carries its data
  // with its id, a missing one has none
  judge: ({ status, body }, link) => {
    const id = shape.exec(link)?.[1] ?? ""
    const data = body.includes("data-player-data=")
    const own = new RegExp(`&quot;album_id&quot;:${id}\\b`).test(body)
    return {
      result: status !== 200 ? null : !data ? "dead" : own ? "alive" : null,
      evidence: `${status} ${!data ? "no player data" : own ? "album" : "other album"}`,
    }
  },
  testLinks: {
    alive:
      "https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=1/transparent=true/",
    dead: "https://bandcamp.com/EmbeddedPlayer/album=868599322/size=medium/bgcol=ffffff/linkcol=63b2cc/t=1/transparent=true/",
  },
}

export default rule
