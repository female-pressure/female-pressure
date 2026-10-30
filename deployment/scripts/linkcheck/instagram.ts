import type { Answer } from "./rule.ts"

// shared by the two instagram rules, which read one HEAD request

export const instagramProfile =
  /^https?:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._]+\/?$/

// from a datacenter ip instagram sends every profile to its login page, which
// carries all policy headers whether the profile exists or not: rule X5
const toLogin = ({ hops }: Answer) =>
  hops.some((hop) => hop.location?.includes("instagram.com/accounts/login/"))

// d: document-policy, p: permissions-policy, c: cross-origin-resource-policy
export const policies = (answer: Answer) =>
  answer.status !== 200 || toLogin(answer)
    ? null
    : ["document-policy", "permissions-policy", "cross-origin-resource-policy"]
        .filter((name) => answer.headers.has(name))
        .map((name) => name[0])
        .join("")
