import { createHash } from "node:crypto"

// the legacy reset stores this for its member token; the other links keep a
// shorter hash (linkToken.ts)
function hashLinkToken(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

export { hashLinkToken }
