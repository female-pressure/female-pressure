import { beforeAll, describe, expect, it } from "@jest/globals"

beforeAll(() => {
  // the test key used with Andreas's functions
  process.env.LINK_TOKEN_KEY = "00112233445566778899aabbccddeeff"
})

const lib = () => import("@/lib/linkToken")

describe("link tokens", () => {
  it("are 22 url-safe characters and differ each time", async () => {
    const { createLinkToken } = await lib()
    const a = createLinkToken(3701)
    const b = createLinkToken(3701)
    expect(a.link).toMatch(/^[A-Za-z0-9_-]{22}$/)
    expect(a.link).not.toBe(b.link)
    expect(a.hash).toMatch(/^[0-9a-f]{8}$/)
  })

  it("read back to member id and hash", async () => {
    const { createLinkToken, readLinkToken } = await lib()
    const { link, hash } = createLinkToken(3701)
    expect(readLinkToken(link)).toEqual({ memberId: "3701", hash })
  })

  it("match fp_admin.get_etoken (member 3701, test key)", async () => {
    const { readLinkToken } = await lib()
    // made on the local db: its 3-byte hash was 45a35b
    expect(readLinkToken("gK58CayWcJWMTBkElpad7Q")).toEqual({
      memberId: "3701",
      hash: "45a35b2a",
    })
  })

  it("give another hash when changed", async () => {
    const { createLinkToken, readLinkToken } = await lib()
    const { link, hash } = createLinkToken(3701)
    const changed = (link[0] === "A" ? "B" : "A") + link.slice(1)
    expect(readLinkToken(changed)?.hash).not.toBe(hash)
  })

  it("refuse anything that isn't 22 url-safe characters", async () => {
    const { readLinkToken } = await lib()
    expect(readLinkToken("short")).toBeNull()
    expect(readLinkToken("a".repeat(23))).toBeNull()
    expect(readLinkToken("+".repeat(22))).toBeNull()
  })

  it("join the hash before and the link after an insert", async () => {
    const { linkFor, newLinkSecret, readLinkToken } = await lib()
    const secret = newLinkSecret()
    expect(readLinkToken(linkFor(secret, 42))).toEqual({
      memberId: "42",
      hash: secret.hash,
    })
  })

  it("need the key", async () => {
    const { createLinkToken } = await lib()
    const saved = process.env.LINK_TOKEN_KEY
    process.env.LINK_TOKEN_KEY = "not-hex"
    try {
      expect(() => createLinkToken(1)).toThrow("LINK_TOKEN_KEY")
    } finally {
      process.env.LINK_TOKEN_KEY = saved
    }
  })
})
