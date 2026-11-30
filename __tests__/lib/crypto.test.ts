import { beforeAll, describe, expect, it } from "@jest/globals"

// crypto.ts reads process.env.APP_SECRET_KEY at module-load time and throws
// if it's missing, so the env var must be set before the module is first
// imported anywhere in this test file's module graph.
process.env.APP_SECRET_KEY = "test-secret"

let encryptBytes: (data: Buffer) => string
let decryptBytes: (token: string) => Buffer | null

beforeAll(async () => {
  const mod = await import("@/lib/crypto")
  encryptBytes = mod.encryptBytes
  decryptBytes = mod.decryptBytes
})

const data = Buffer.from("member 3701")

describe("encryptBytes / decryptBytes", () => {
  it("round-trips the bytes", () => {
    expect(decryptBytes(encryptBytes(data))).toEqual(data)
  })

  it("is url-safe", () => {
    expect(encryptBytes(data)).toMatch(/^[A-Za-z0-9_-]+$/)
  })

  it("differs on each call (random iv)", () => {
    expect(encryptBytes(data)).not.toBe(encryptBytes(data))
  })

  it("refuses a changed character", () => {
    const token = encryptBytes(data)
    const i = Math.floor(token.length / 2)
    const changed =
      token.slice(0, i) + (token[i] === "A" ? "B" : "A") + token.slice(i + 1)
    expect(decryptBytes(changed)).toBeNull()
  })

  // the targeted change an unauthenticated cipher would let through
  it("refuses bytes changed without the key", () => {
    const bytes = Buffer.from(encryptBytes(data), "base64url")
    const wanted = Buffer.from("member 3611")
    for (let i = 0; i < data.length; i++) {
      bytes[12 + i] ^= data[i] ^ wanted[i]
    }
    expect(decryptBytes(bytes.toString("base64url"))).toBeNull()
  })

  it("refuses a shortened token", () => {
    expect(decryptBytes(encryptBytes(data).slice(0, -6))).toBeNull()
  })

  it("returns null for garbage", () => {
    expect(decryptBytes("not-a-token")).toBeNull()
  })

  it("throws a TypeError when given a non-string", () => {
    // @ts-expect-error runtime test of invalid input type
    expect(() => decryptBytes(123)).toThrow(TypeError)
  })
})
