import { describe, expect, it } from "@jest/globals"
import { isAlternative } from "@/lib/linkAlternative"

// the protocol check fills location without a redirect; a redirect fills redir
describe("isAlternative", () => {
  const location = "https://example.test/"

  it("is an alternative when no redirect happened", () => {
    expect(isAlternative({ location, redir: null })).toBe(true)
  })

  it("is a redirect when redir is filled", () => {
    expect(isAlternative({ location, redir: "301" })).toBe(false)
  })

  it("is neither without a location", () => {
    expect(isAlternative({ location: null, redir: null })).toBe(false)
  })
})
