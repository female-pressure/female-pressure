import type { Rule } from "../rule.ts"

// the page itself is behind a bot wall: 202 for every id
const shape = /^https?:\/\/(www\.|m\.)?imdb\.com\/(name|title)\/((nm|tt)\d+)/

const rule: Rule = {
  medium: "imdb",
  checker: "api",
  order: 1,
  links: "imdb people and titles",
  checks:
    "asks imdb's search suggestions for the id: ok when the id comes back. can only say ok: the page is behind a bot wall",
  applies: shape,
  mayConclude: "alive",
  request: (link) => {
    const m = shape.exec(link)
    return m
      ? { url: `https://v3.sg.media-imdb.com/suggestion/x/${m[3]}.json` }
      : null
  },
  // 200 for anything: an id it does not find falls back to fuzzy matches, so
  // only the id coming back decides
  judge: ({ status, body }, link) => {
    const id = shape.exec(link)?.[3]
    const found = status === 200 && body.includes(`"id":"${id}"`)
    return {
      result: found ? "alive" : null,
      evidence: found ? "id" : `${status} no id`,
    }
  },
  testLinks: {
    alive: "https://www.imdb.com/title/tt0364045/",
    dead: "https://www.imdb.com/name/nm999999999/",
  },
}

export default rule
