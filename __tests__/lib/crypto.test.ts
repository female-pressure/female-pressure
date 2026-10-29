import { beforeAll, describe, expect, it, jest } from "@jest/globals"

// crypto.ts reads process.env.APP_SECRET_KEY at module-load time and throws
// if it's missing, so the env var must be set before the module is first
// imported anywhere in this test file's module graph.
process.env.APP_SECRET_KEY = "test-secret"

let encryptObject: <T extends Record<string, string | number>>(
  data: T
) => string
let decryptObject: <T extends Record<string, string | number>>(
  encData: string
) => T | null

beforeAll(async () => {
  const mod = await import("@/lib/crypto")
  encryptObject = mod.encryptObject
  decryptObject = mod.decryptObject
})

// crypto.ts intentionally console.errors on every decrypt failure path (see
// the eslint-disable comments in src/lib/crypto.ts); several tests below
// exercise those failure paths on purpose, so silence the noise here rather
// than letting it pollute the "pristine" test output.
jest.spyOn(console, "error").mockImplementation(() => {})

describe("encryptObject / decryptObject", () => {
  it("round-trips a simple object", () => {
    const data = { id: 42, name: "test" }
    const encrypted = encryptObject(data)
    expect(decryptObject(encrypted)).toEqual(data)
  })

  it("produces a string containing an iv and ciphertext separated by ':'", () => {
    const encrypted = encryptObject({ id: 1 })
    const parts = encrypted.split(":")
    expect(parts).toHaveLength(2)
    expect(parts[0].length).toBeGreaterThan(0)
    expect(parts[1].length).toBeGreaterThan(0)
  })

  it("produces different ciphertext for the same input on each call (random iv)", () => {
    const data = { id: 1 }
    expect(encryptObject(data)).not.toBe(encryptObject(data))
  })

  it("fails to decrypt tampered ciphertext", () => {
    const encrypted = encryptObject({ id: 1, name: "test" })
    const [iv, payload] = encrypted.split(":")
    // flip the ciphertext to corrupt it
    const tamperedPayload =
      payload.slice(0, -4) + (payload.slice(-4) === "AAAA" ? "BBBB" : "AAAA")
    expect(decryptObject(`${iv}:${tamperedPayload}`)).toBeNull()
  })

  it("returns null for a malformed encrypted string", () => {
    expect(decryptObject("not-a-valid-encrypted-string")).toBeNull()
  })

  it("throws a TypeError when given a non-string", () => {
    // @ts-expect-error runtime test of invalid input type
    expect(() => decryptObject(123)).toThrow(TypeError)
  })

  it("throws a TypeError when given undefined", () => {
    // @ts-expect-error runtime test of invalid input type
    expect(() => decryptObject(undefined)).toThrow(TypeError)
  })
})
