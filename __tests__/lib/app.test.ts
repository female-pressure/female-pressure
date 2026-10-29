import { describe, expect, it, afterEach } from "@jest/globals"
import { buildAssetUrl, buildUrl, getBaseUrl, onProtectedPage } from "@/lib/app"

describe("buildAssetUrl", () => {
  it("joins base, path and filename", () => {
    expect(buildAssetUrl("photo.jpg", "images/japan")).toBe(
      "https://assets.femalepressure.net/images/japan/photo.jpg"
    )
  })
  it("omits the path segment when not given", () => {
    expect(buildAssetUrl("press.pdf")).toBe(
      "https://assets.femalepressure.net/press.pdf"
    )
  })
})

describe("getBaseUrl", () => {
  const originalBaseUrl = process.env.BASE_URL
  const originalPublicBaseUrl = process.env.NEXT_PUBLIC_BASE_URL

  afterEach(() => {
    process.env.BASE_URL = originalBaseUrl
    process.env.NEXT_PUBLIC_BASE_URL = originalPublicBaseUrl
  })

  it("prefers BASE_URL when set", () => {
    process.env.BASE_URL = "http://localhost:3000"
    process.env.NEXT_PUBLIC_BASE_URL = "https://test.femalepressure.net"
    expect(getBaseUrl()).toBe("http://localhost:3000")
  })

  it("falls back to NEXT_PUBLIC_BASE_URL when BASE_URL is unset", () => {
    delete process.env.BASE_URL
    process.env.NEXT_PUBLIC_BASE_URL = "https://test.femalepressure.net"
    expect(getBaseUrl()).toBe("https://test.femalepressure.net")
  })

  it("falls back to the production domain when neither is set", () => {
    delete process.env.BASE_URL
    delete process.env.NEXT_PUBLIC_BASE_URL
    expect(getBaseUrl()).toBe("https://femalepressure.net")
  })
})

describe("buildUrl", () => {
  const originalBaseUrl = process.env.BASE_URL
  const originalPublicBaseUrl = process.env.NEXT_PUBLIC_BASE_URL

  afterEach(() => {
    process.env.BASE_URL = originalBaseUrl
    process.env.NEXT_PUBLIC_BASE_URL = originalPublicBaseUrl
  })

  it("builds a URL from the base and a path (server-side, jsdom has a window so this actually uses window.location.origin)", () => {
    // jsdom always defines `window`, so buildUrl always takes the client
    // branch in this test environment, regardless of BASE_URL.
    expect(buildUrl("about")).toBe("http://localhost/about")
  })

  it("returns just the base URL when no path is given", () => {
    expect(buildUrl()).toBe("http://localhost/")
  })

  it("appends query params given as an object", () => {
    expect(buildUrl("search", { term: "test" })).toBe(
      "http://localhost/search?term=test"
    )
  })

  it("appends query params given as an array of tuples", () => {
    expect(buildUrl("search", [["term", "test"]])).toBe(
      "http://localhost/search?term=test"
    )
  })
})

describe("onProtectedPage", () => {
  it("is true for /member paths", () => {
    expect(onProtectedPage("/member/profile")).toBe(true)
  })
  it("is true for /admin paths", () => {
    expect(onProtectedPage("/admin/edit-pages")).toBe(true)
  })
  it("is false for public paths", () => {
    expect(onProtectedPage("/about")).toBe(false)
  })
  it("is false for the root path", () => {
    expect(onProtectedPage("/")).toBe(false)
  })
})
