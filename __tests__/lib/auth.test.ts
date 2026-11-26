import { describe, expect, it } from "@jest/globals"

import { createLinkToken, hashLinkToken } from "@/lib/auth"

describe("createLinkToken", () => {
  it("is 22 url-safe characters", () => {
    expect(createLinkToken()).toMatch(/^[A-Za-z0-9_-]{22}$/)
  })

  it("differs each time", () => {
    expect(createLinkToken()).not.toBe(createLinkToken())
  })
})

describe("hashLinkToken", () => {
  // the published sha256 test vector
  it("is the token's sha256 in hex", () => {
    expect(hashLinkToken("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    )
  })
})
