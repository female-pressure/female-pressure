import { webcrypto } from "crypto"
import { fromEnv } from "@/config"

const { subtle } = webcrypto
const config = fromEnv()
const algorithm = "AES-CBC"
const rounds = 9921
const keySize = 32

function encryptObject(data: Object): string {
  const iv = webcrypto.getRandomValues(new Uint8Array(16))
  const algorithm = { iv, name: "AES-CBC" }
  const key = crypto.pbkdf2Sync(secret, salt, rounds, keySize, "sha512")
  let cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv)
  let encryptedData = Buffer.concat([
    cipher.update(JSON.stringify(data)),
    cipher.final(),
  ])
  return iv.toString("base64") + ":" + encryptedData.toString("base64")
}

function decryptObject<T>(encData: string): T | null {
  if (secret === undefined) {
    throw new CryptoMissingValueError("APP_SECRET_KEY secret not set")
  }
  if (encData === undefined) {
    console.error(encData)
    throw new TypeError("encData is undefined")
  }
  if (typeof encData !== "string") {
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
    console.error(err)
    return null
  }
}

export { encryptObject, decryptObject }
