import { describe, expect, it } from "@jest/globals"
import { welcomeCookieValue, welcomeName } from "@/lib/welcomeCookie"

describe("welcomeName", () => {
  it("returns the name for its own token", () => {
    expect(welcomeName(welcomeCookieValue("abc", "Eva"), "abc")).toBe("Eva")
  })

  it("handles a token with dashes", () => {
    const token = "-5ky-lBoWwSH8TWtYOyXiQ"
    expect(welcomeName(welcomeCookieValue(token, "Eva"), token)).toBe("Eva")
  })

  it("keeps a name with a dash or a dot whole", () => {
    expect(welcomeName(welcomeCookieValue("abc", "Anne-Marie"), "abc")).toBe(
      "Anne-Marie"
    )
    expect(welcomeName(welcomeCookieValue("abc", "J.D."), "abc")).toBe("J.D.")
  })

  it("refuses another token's cookie", () => {
    expect(welcomeName(welcomeCookieValue("abc", "Eva"), "xyz")).toBeNull()
    expect(welcomeName(welcomeCookieValue("ab-c", "Eva"), "ab")).toBeNull()
  })

  it("returns null without a cookie", () => {
    expect(welcomeName(undefined, "abc")).toBeNull()
  })
})
