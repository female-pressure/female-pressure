// shared by the two bandcamp rules, so they ask the same thing and the runner
// sends one request for both

// an artist root is refused from a datacenter ip, its /music page is not
export const bandcampTarget = (link: string) =>
  /^https?:\/\/[^/]+\/?$/.test(link) ? link.replace(/\/?$/, "/music") : link

// without scheme, query and trailing slash, so http and https compare equal
export const bare = (url: string) =>
  url
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/[?#].*$/, "")
    .replace(/\/$/, "")
