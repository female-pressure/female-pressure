import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

const rule: Rule = {
  medium: "tiktok",
  checker: "api",
  order: 1,
  links: "every tiktok link",
  checks: "asks tiktok's oEmbed service: 200 ok, 404 or 400 broken",
  applies: /^https?:\/\/(www\.|m\.)?tiktok\.com\/./,
  mayConclude: "both",
  request: (link) => ({
    url: "https://www.tiktok.com/oembed?url=" + encodeURIComponent(link),
  }),
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.tiktok.com/@djtatimia",
    dead: "https://www.tiktok.com/@fpprobe9x7q2nosuch",
  },
}

export default rule
