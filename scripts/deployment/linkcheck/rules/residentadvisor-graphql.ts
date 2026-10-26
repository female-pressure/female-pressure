import type { Rule } from "../rule.ts"

// artist pages only: news, features, labels, festivals, events and clubs are
// other objects
const shape = /^https?:\/\/([a-z]{2}\.)?ra\.co\/dj\/([^/?#]+)/

const rule: Rule = {
  medium: "residentadvisor",
  checker: "api",
  order: 1,
  applies: shape,
  mayConclude: "both",
  request: (link) => {
    const m = shape.exec(link)
    if (!m) {
      return null
    }
    let slug: string
    try {
      slug = decodeURIComponent(m[2])
    } catch {
      return null
    }
    const query = `{artist(slug:${JSON.stringify(slug)}){id}}`
    return {
      url: "https://ra.co/graphql",
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query }),
    }
  },
  // 200 either way: an artist that exists comes back as an object, one that
  // does not as null. an answer with errors concludes nothing
  judge: ({ status, body }) => {
    if (status !== 200) {
      return { result: null, evidence: String(status) }
    }
    if (body.includes('"errors"')) {
      return { result: null, evidence: body.slice(0, 200) }
    }
    if (body.includes('"artist":{')) {
      return { result: "alive", evidence: "artist" }
    }
    if (body.includes('"artist":null')) {
      return { result: "dead", evidence: "artist null" }
    }
    return { result: null, evidence: body.slice(0, 200) }
  },
  testLinks: {
    alive: "https://ra.co/dj/electricindigo",
    dead: "https://ra.co/dj/fpprobe9x7q2nosuch",
  },
}

export default rule
