import { describe, expect, it } from "@jest/globals"
import { EMAILS, splitEmail } from "@/lib/publicEmail"

describe("splitEmail", () => {
  it("splits a simple address into user and domain", () => {
    expect(splitEmail("info@femalepressure.net")).toEqual({
      user: "info",
      domain: "femalepressure.net",
    })
  })

  it("splits a subdomain address", () => {
    expect(splitEmail("list@mailman.femalepressure.net")).toEqual({
      user: "list",
      domain: "mailman.femalepressure.net",
    })
  })

  it("never joins user and domain into a single 'user@domain' string on the object", () => {
    const result = splitEmail("data@femalepressure.net")
    expect(Object.values(result).join("")).not.toContain("@")
  })
})

describe("EMAILS", () => {
  const expected: [keyof typeof EMAILS, string, string][] = [
    ["info", "info", "femalepressure.net"],
    ["concierge", "concierge", "femalepressure.net"],
    ["podcast", "podcast", "femalepressure.net"],
    ["data", "data", "femalepressure.net"],
    ["bandcamp", "bandcamp", "femalepressure.net"],
    ["rojava", "rojava", "femalepressure.net"],
    ["vs", "vs", "femalepressure.net"],
    ["list", "list", "mailman.femalepressure.net"],
    ["listLeave", "list-leave", "mailman.femalepressure.net"],
  ]

  it.each(expected)("%s is pre-split into user/domain", (key, user, domain) => {
    expect(EMAILS[key]).toEqual({ user, domain })
  })

  it("exposes exactly the documented set of addresses", () => {
    expect(Object.keys(EMAILS).sort()).toEqual(
      expected.map(([key]) => key).sort()
    )
  })
})
