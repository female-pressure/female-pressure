import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto"

// a link token: 12 random bytes and the member id, one AES-128 block, 22
// characters. the same format as fp_admin.get_etoken / check_etoken

const TOKEN_BYTES = 12
const LINK_PATTERN = /^[A-Za-z0-9_-]{22}$/

// read when used, so the app starts without it
function key() {
  const hex = process.env.LINK_TOKEN_KEY
  if (!hex || !/^[0-9a-fA-F]{32}$/.test(hex)) {
    throw new Error("LINK_TOKEN_KEY must be 32 hex characters")
  }
  return Buffer.from(hex, "hex")
}

// what the database keeps: the first 4 bytes of the token's sha256, in hex
function hashOf(token: Buffer) {
  return createHash("sha256")
    .update(token)
    .digest()
    .subarray(0, 4)
    .toString("hex")
}

interface LinkSecret {
  token: Buffer
  hash: string
}

// for a row whose member id is only known after the insert
function newLinkSecret(): LinkSecret {
  const token = randomBytes(TOKEN_BYTES)
  return { token, hash: hashOf(token) }
}

function linkFor(secret: LinkSecret, memberId: number | string) {
  const block = Buffer.alloc(16)
  secret.token.copy(block)
  block.writeInt32BE(Number(memberId), TOKEN_BYTES)
  const cipher = createCipheriv("aes-128-ecb", key(), null)
  cipher.setAutoPadding(false)
  return Buffer.concat([cipher.update(block), cipher.final()]).toString(
    "base64url"
  )
}

function createLinkToken(memberId: number | string) {
  const secret = newLinkSecret()
  return { link: linkFor(secret, memberId), hash: secret.hash }
}

// a changed link still decrypts, to some other id and token: only the hash
// comparison in the database refuses it
function readLinkToken(
  link: string
): { memberId: string; hash: string } | null {
  if (typeof link !== "string" || !LINK_PATTERN.test(link)) {
    return null
  }
  const decipher = createDecipheriv("aes-128-ecb", key(), null)
  decipher.setAutoPadding(false)
  const block = Buffer.concat([
    decipher.update(Buffer.from(link, "base64url")),
    decipher.final(),
  ])
  const memberId = block.readInt32BE(TOKEN_BYTES)
  if (memberId < 1) {
    return null
  }
  return {
    memberId: String(memberId),
    hash: hashOf(block.subarray(0, TOKEN_BYTES)),
  }
}

export { createLinkToken, linkFor, newLinkSecret, readLinkToken }
export type { LinkSecret }
