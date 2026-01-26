import * as crypto from "crypto"

const algorithm = "aes-256-cbc"
const rounds = 9921
const keySize = 32
const secret = process.env.APP_SECRET_KEY

class CryptoMissingValueError extends Error {}

if (secret === undefined) {
  throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
}

const salt = crypto.createHash("sha1").update(secret).digest("hex")

function encryptObject<T extends Record<string, string | number>>(
  data: T
): string {
  if (secret === undefined) {
    throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
  }
  try {
    const iv = crypto.randomBytes(16)
    const key = crypto.pbkdf2Sync(secret, salt, rounds, keySize, "sha512")
    const cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv)
    const encryptedData = Buffer.concat([
      cipher.update(JSON.stringify(data)),
      cipher.final(),
    ])
    return iv.toString("base64") + ":" + encryptedData.toString("base64")
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return ""
  }
}

function decryptObject<T extends Record<string, string | number>>(
  encData: string
): T | null {
  if (secret === undefined) {
    throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
  }
  if (encData === undefined) {
    // eslint-disable-next-line no-console
    console.error(encData)
    throw new TypeError("encData is undefined")
  }
  if (typeof encData !== "string") {
    // eslint-disable-next-line no-console
    console.error(encData)
    throw new TypeError("encData not a string")
  }
  try {
    const parts = encData.split(":")
    const firstPart = parts.shift()
    if (firstPart === undefined) {
      throw new Error("no iv found in ecrpyted string")
    }
    const iv = Buffer.from(firstPart, "base64")
    const encryptedData = Buffer.from(parts.join(":"), "base64")
    const key = crypto.pbkdf2Sync(secret, salt, rounds, keySize, "sha512")
    const decipher = crypto.createDecipheriv(algorithm, Buffer.from(key), iv)
    let decryptedData = decipher.update(encryptedData)
    decryptedData = Buffer.concat([decryptedData, decipher.final()])
    return JSON.parse(decryptedData.toString())
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return null
  }
}

/**
 * Encrypt a string (used for session JWTs)
 */
function encryptString(data: string): string {
  if (secret === undefined) {
    throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
  }
  try {
    const iv = crypto.randomBytes(16)
    const key = crypto.pbkdf2Sync(secret, salt, rounds, keySize, "sha512")
    const cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv)
    const encryptedData = Buffer.concat([cipher.update(data, "utf8"), cipher.final()])
    return iv.toString("base64") + ":" + encryptedData.toString("base64")
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return ""
  }
}

/**
 * Decrypt a string (used for session JWTs)
 */
function decryptString(encData: string): string | null {
  if (secret === undefined) {
    throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
  }
  if (!encData || typeof encData !== "string") {
    return null
  }
  try {
    const parts = encData.split(":")
    const firstPart = parts.shift()
    if (firstPart === undefined) {
      return null
    }
    const iv = Buffer.from(firstPart, "base64")
    const encryptedData = Buffer.from(parts.join(":"), "base64")
    const key = crypto.pbkdf2Sync(secret, salt, rounds, keySize, "sha512")
    const decipher = crypto.createDecipheriv(algorithm, Buffer.from(key), iv)
    let decryptedData = decipher.update(encryptedData)
    decryptedData = Buffer.concat([decryptedData, decipher.final()])
    return decryptedData.toString("utf8")
  } catch {
    return null
  }
}

export { encryptObject, decryptObject, encryptString, decryptString }
