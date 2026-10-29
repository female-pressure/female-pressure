import { describe, expect, it } from "@jest/globals"
import { isCosmeticRedirect } from "@/lib/cosmeticRedirect"

// what any admin may apply to member profiles; every other redirect is a
// superadmin's
describe("isCosmeticRedirect", () => {
  it.each([
    ["http://example.test/a", "https://example.test/a"],
    ["https://example.test/a", "https://www.example.test/a"],
    ["https://www.example.test/a", "https://example.test/a"],
    ["https://example.test/a", "https://example.test/a/"],
    ["https://example.test/a/", "https://example.test/a"],
    ["https://example.test/About", "https://example.test/about"],
    ["https://Example.TEST/a", "https://example.test/a"],
    ["https://example.test:443/a", "https://example.test/a"],
    ["http://example.test/a?x=1#top", "https://www.example.test/a/?x=1#top"],
  ])("lets any admin apply %s → %s", (from, to) => {
    expect(isCosmeticRedirect(from, to)).toBe(true)
  })

  it.each([
    ["https://example.test/a", "http://example.test/a"],
    ["https://example.test/a", "https://other.test/a"],
    ["https://example.test/a", "https://blog.example.test/a"],
    ["https://example.test/a", "https://example.test:8443/a"],
    ["https://example.test/a", "https://example.test/b"],
    ["https://example.test/a", "https://example.test/a/b"],
    ["https://example.test/a", "https://example.test/a?x=1"],
    ["https://example.test/a?x=1", "https://example.test/a?X=1"],
    ["https://example.test/a", "https://example.test/a#top"],
    ["ftp://example.test/a", "https://example.test/a"],
    ["not a link", "https://example.test/a"],
    ["https://example.test/a", "not a link"],
  ])("leaves %s → %s to a superadmin", (from, to) => {
    expect(isCosmeticRedirect(from, to)).toBe(false)
  })
})
