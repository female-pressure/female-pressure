import type { Rule } from "../rule.ts"

// not an api: the embed page carries the account's data for an account it
// shows, and a shell for every other: dead, private, and public ones too
const shape = /^https?:\/\/(www\.)?instagram\.com\/([A-Za-z0-9._]+)\/?$/

const rule: Rule = {
  medium: "instagram",
  checker: "api",
  order: 1,
  links: "instagram profiles",
  checks:
    "loads the profile's embed page: ok when it carries the account's data. can only say ok: missing, private and some public accounts get the same empty page",
  applies: shape,
  mayConclude: "alive",
  request: (link) => {
    const m = shape.exec(link)
    return m ? { url: `https://www.instagram.com/${m[2]}/embed/` } : null
  },
  judge: ({ status, body }, link) => {
    const name = shape.exec(link)?.[2].toLowerCase()
    const page = body.toLowerCase()
    const account =
      status === 200 &&
      page.includes(`\\"username\\":\\"${name}\\"`) &&
      page.includes("edge_owner_to_timeline_media")
    return {
      result: account ? "alive" : null,
      evidence: account ? "account" : `${status} no account`,
    }
  },
  testLinks: {
    alive: "https://www.instagram.com/femalepressure_official/",
    dead: "https://www.instagram.com/fpprobe9x7q2nosuch/",
  },
}

export default rule
