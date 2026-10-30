import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

// the blog root, or a post. other pages, /p/ and /search/ for example, were
// never probed
const shape =
  /^https?:\/\/([a-z0-9-]+\.blogspot\.com)(\/|\/\d{4}\/\d{2}\/[^?#]*)?(?=$|[?#])/

const rule: Rule = {
  medium: "blogspot",
  checker: "api",
  order: 1,
  links: "a blogspot blog's front page or a post",
  checks:
    "asks the blog's feed: 200 ok, 404 or 400 broken. the page itself sends a missing post to the front page",
  applies: shape,
  mayConclude: "both",
  // the page redirects a missing post to the blog root, which answers 200. the
  // feed answers 404 for a blog or a post path that does not exist
  request: (link) => {
    const m = shape.exec(link)
    if (!m) {
      return null
    }
    const path = m[2] ?? ""
    const query = new URLSearchParams(
      path === "" || path === "/"
        ? { alt: "json", "max-results": "0" }
        : { alt: "json", path }
    )
    return { url: `https://${m[1]}/feeds/posts/default?${query}` }
  },
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive:
      "https://dialogo2000.blogspot.com/2019/01/nobel-laureates-call-to-end-solitary.html",
    dead: "https://dialogo2000.blogspot.com/2019/01/nobel-laureates-call-to-",
  },
}

export default rule
