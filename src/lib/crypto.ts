import * as crypto from "crypto"

// authenticated: a changed token fails to decrypt instead of decrypting to
// something else
const algorithm = "aes-256-gcm"
const ivSize = 12
const tagSize = 16
const rounds = 9921
const keySize = 32
const secret = process.env.APP_SECRET_KEY

class CryptoMissingValueError extends Error {}

if (secret === undefined) {
  throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
}

const salt = crypto.createHash("sha1").update(secret).digest("hex")
const key = crypto.pbkdf2Sync(secret, salt, rounds, keySize, "sha512")

// iv, ciphertext and tag in one url-safe string (base64url)
function encryptBytes(data: Buffer): string {
  const iv = crypto.randomBytes(ivSize)
  const cipher = crypto.createCipheriv(algorithm, key, iv, {
    authTagLength: tagSize,
  })
  return Buffer.concat([
    iv,
    cipher.update(data),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64url")
}

function decryptBytes(token: string): Buffer | null {
  if (typeof token !== "string") {
    throw new TypeError("token not a string")
  }
  const bytes = Buffer.from(token, "base64url")
  if (bytes.length <= ivSize + tagSize) {
    return null
  }
  try {
    const decipher = crypto.createDecipheriv(
      algorithm,
      key,
      bytes.subarray(0, ivSize),
      { authTagLength: tagSize }
    )
    decipher.setAuthTag(bytes.subarray(bytes.length - tagSize))
    return Buffer.concat([
      decipher.update(bytes.subarray(ivSize, bytes.length - tagSize)),
      decipher.final(),
    ])
  } catch {
    // changed, damaged or cut off: an expected outcome, not an error
    return null
  }
}

export { encryptBytes, decryptBytes }
