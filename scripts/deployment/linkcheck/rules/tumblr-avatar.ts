import type { Rule } from "../rule.ts"

// the website refuses scripts from anywhere [403, 2026-10-26]; the api's avatar
// needs no key and answers for the blog, not a post: roots only
const blog = /^https?:\/\/([a-z0-9-]+)\.tumblr\.com\/?$/i

const rule: Rule = {
  medium: "tumblr",
  checker: "api",
  order: 1,
  applies: blog,
  appliesNot: /^https?:\/\/www\.tumblr\.com/i,
  mayConclude: "both",
  request: (link) => {
    const name = blog.exec(link)?.[1]
    return name
      ? {
          url: `https://api.tumblr.com/v2/blog/${name.toLowerCase()}.tumblr.com/avatar/64`,
        }
      : null
  },
  // a blog's avatar redirects to the image, a missing blog answers 404
  judge: ({ status }) => ({
    result: [200, 301, 302].includes(status)
      ? "alive"
      : status === 404
        ? "dead"
        : null,
    evidence: String(status),
  }),
  testLinks: {
    alive: "https://staff.tumblr.com/",
    dead: "https://fp-probe-9x7q2nosuch.tumblr.com/",
  },
}

export default rule
