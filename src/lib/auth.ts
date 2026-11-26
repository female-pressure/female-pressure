import { createHash, randomBytes } from "node:crypto"

// 128 bits, url-safe: 22 characters
function createLinkToken() {
  return randomBytes(16).toString("base64url")
}

// the database keeps only this, never the token itself
function hashLinkToken(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

export { createLinkToken, hashLinkToken }
