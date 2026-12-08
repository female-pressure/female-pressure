import { describe, expect, it } from "@jest/globals"

import { hashLinkToken } from "@/lib/auth"

describe("hashLinkToken", () => {
  // the published sha256 test vector
  it("is the token's sha256 in hex", () => {
    expect(hashLinkToken("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    )
  })
})
