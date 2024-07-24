import { randomBytes } from "node:crypto"

function createRandomString(length: number = 128) {
  const bs = randomBytes(length)
  return bs.toString("hex")
}

export { createRandomString }
