import { randomBytes } from "node:crypto"

function createRandomString(length: number = 128) {
  const bs = randomBytes(length / 2)
  return bs.toString("hex")
}

export { createRandomString }
