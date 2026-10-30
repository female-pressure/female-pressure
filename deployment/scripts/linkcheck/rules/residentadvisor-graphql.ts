import type { Rule } from "../rule.ts"

// each kind of page is its own object in the api, an artist by slug, the
// others by id [2026-10-26]
const fields: Record<string, [string, string]> = {
  dj: ["artist", "slug"],
  news: ["newsArticle", "id"],
  features: ["feature", "id"],
  labels: ["label", "id"],
  clubs: ["venue", "id"],
  events: ["event", "id"],
}
const shape =
  /^https?:\/\/([a-z]{2}\.)?ra\.co\/(dj|news|features|labels|clubs|events)\/([^/?#]+)/

const rule: Rule = {
  medium: "residentadvisor",
  checker: "api",
  order: 1,
  links: "resident advisor artist, news, feature, label, club and event pages",
  checks:
    "asks ra's api for the page: found ok, not found broken; an answer with errors decides nothing",
  applies: shape,
  mayConclude: "both",
  request: (link) => {
    const m = shape.exec(link)
    const field = m?.[2] ? fields[m[2]] : undefined
    if (!m?.[3] || !field) {
      return null
    }
    let value: string
    try {
      value = decodeURIComponent(m[3])
    } catch {
      return null
    }
    const [name, arg] = field
    if (arg === "id" && !/^\d+$/.test(value)) {
      return null
    }
    // the answer is always called x, whatever was asked
    const query = `{x:${name}(${arg}:${JSON.stringify(value)}){id}}`
    return {
      url: "https://ra.co/graphql",
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query }),
    }
  },
  // 200 either way: what exists comes back as an object, what does not as
  // null. an answer with errors concludes nothing
  judge: ({ status, body }, link) => {
    const name = fields[shape.exec(link)?.[2] ?? ""]?.[0] ?? "x"
    if (status !== 200) {
      return { result: null, evidence: String(status) }
    }
    if (body.includes('"errors"')) {
      return { result: null, evidence: body.slice(0, 200) }
    }
    if (body.includes('"x":{')) {
      return { result: "alive", evidence: name }
    }
    if (body.includes('"x":null')) {
      return { result: "dead", evidence: `${name} null` }
    }
    return { result: null, evidence: body.slice(0, 200) }
  },
  testLinks: {
    alive: "https://ra.co/dj/electricindigo",
    dead: "https://ra.co/dj/fpprobe9x7q2nosuch",
  },
}

export default rule
