import type { Rule } from "../rule.ts"

const shape = /^https?:\/\/([a-z-]+)\.(m\.)?wikipedia\.org\/wiki\/([^?#]+)/

const rule: Rule = {
  medium: "wikipedia",
  checker: "api",
  order: 1,
  links: "wikipedia articles, any language",
  checks: "asks wikipedia's api for the title: found ok, missing broken",
  applies: shape,
  mayConclude: "both",
  request: (link) => {
    const m = shape.exec(link)
    if (!m) {
      return null
    }
    let title: string
    try {
      title = decodeURIComponent(m[3])
    } catch {
      return null
    }
    const query = new URLSearchParams({
      action: "query",
      format: "json",
      titles: title,
    })
    return { url: `https://${m[1]}.wikipedia.org/w/api.php?${query}` }
  },
  // the api answers 200 for every title, so the body decides. an error object
  // carries neither marker and concludes nothing
  judge: ({ status, body }) => {
    if (status !== 200) {
      return { result: null, evidence: String(status) }
    }
    if (body.includes('"pageid":')) {
      return { result: "alive", evidence: "pageid" }
    }
    if (body.includes('"missing":')) {
      return { result: "dead", evidence: "missing" }
    }
    return { result: null, evidence: body.slice(0, 200) }
  },
  testLinks: {
    alive: "https://en.wikipedia.org/wiki/Canary_Burton",
    dead: "https://en.wikipedia.org/wiki/Fpprobe9x7q2nosuch",
  },
}

export default rule
