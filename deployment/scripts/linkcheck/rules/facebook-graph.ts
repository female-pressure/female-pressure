import type { Rule } from "../rule.ts"

// a page name, or the id at the end of the people and pages shapes. groups,
// events, posts and watch links are objects graph does not answer for
const shape =
  /^https?:\/\/(www\.)?facebook\.com\/((people|pages)\/[^/]+\/(\d+)|([A-Za-z0-9.]+))\/?$/

const rule: Rule = {
  medium: "facebook",
  checker: "api",
  order: 1,
  links:
    "facebook pages by name or id; not groups, events, posts or profile.php",
  checks:
    "asks facebook's graph api: 200 ok. can only say ok: graph answers 400 for some live pages too",
  applies: shape,
  appliesNot: /profile\.php/,
  mayConclude: "alive",
  request: (link) => {
    const m = shape.exec(link)
    const name = m?.[4] ?? m?.[5]
    return name
      ? { url: `https://graph.facebook.com/${name}/picture?redirect=0` }
      : null
  },
  // graph answers 400 for an invented name and for some live pages alike, so
  // only a 200 decides
  judge: ({ status }) => ({
    result: status === 200 ? "alive" : null,
    evidence: String(status),
  }),
  testLinks: {
    alive: "https://www.facebook.com/femalepressure",
    dead: "https://www.facebook.com/fpprobe9x7q2nosuch",
  },
}

export default rule
