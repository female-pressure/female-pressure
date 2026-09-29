import { describe, expect, it } from "@jest/globals"
import { detectServiceFromUrl } from "@/lib/service"

// a few rows of media_dom, as getMediaDomains returns them
const domains = [
  { name: "bandcamp", domPart: "bandcamp" },
  { name: "bandcamp", domPart: "bc.fm" },
  { name: "github", domPart: "github.io" },
  { name: "residentadvisor", domPart: "ra.co" },
  { name: "soundcloud", domPart: "soundcloud" },
  { name: "x", domPart: "t.co" },
  { name: "x", domPart: "x" },
  { name: "youtube", domPart: "youtube" },
]

describe("detectServiceFromUrl", () => {
  it("finds a domain part anywhere in the host", () => {
    expect(detectServiceFromUrl("https://www.youtube.com/c/x", domains)).toBe(
      "youtube"
    )
    expect(detectServiceFromUrl("https://de.ra.co/dj/alina", domains)).toBe(
      "residentadvisor"
    )
    expect(detectServiceFromUrl("https://x.com/indigo", domains)).toBe("x")
  })

  it("matches short domains with their dot", () => {
    expect(detectServiceFromUrl("https://bc.fm/abc", domains)).toBe("bandcamp")
    expect(detectServiceFromUrl("https://t.co/abc", domains)).toBe("x")
  })

  // the hand-written check it replaces found ra.co inside sierra.com
  it("matches whole parts only", () => {
    expect(detectServiceFromUrl("https://sierra.com/", domains)).toBe("web")
    expect(detectServiceFromUrl("https://bcxfm.org/", domains)).toBe("web")
    expect(detectServiceFromUrl("https://mixture.com/", domains)).toBe("web")
  })

  // the domain decides, not a subdomain
  it("prefers the match furthest right", () => {
    expect(detectServiceFromUrl("https://soundcloud.github.io/", domains)).toBe(
      "github"
    )
    expect(detectServiceFromUrl("https://artist.bandcamp.com/", domains)).toBe(
      "bandcamp"
    )
  })

  it("reads the host only, not the path", () => {
    expect(
      detectServiceFromUrl("https://example.com/youtube.com", domains)
    ).toBe("web")
  })

  // the trigger compares case-sensitively; normalizeWebLink lowers the host
  // before a link is stored
  it("does not fold case, like the trigger", () => {
    expect(detectServiceFromUrl("https://WWW.YOUTUBE.COM/", domains)).toBe(
      "web"
    )
  })

  it("falls back to web", () => {
    expect(detectServiceFromUrl("", domains)).toBe("web")
    expect(detectServiceFromUrl("not a link", domains)).toBe("web")
    expect(detectServiceFromUrl("https://indigo-inc.at/", [])).toBe("web")
  })
})
