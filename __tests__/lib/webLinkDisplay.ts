import { describe, expect, it } from "@jest/globals"
import { displayProfileWebLinks, displayWebLink } from "@/lib/webLinkDisplay"
import { urlKey } from "@/lib/validation/validators"

describe("displayWebLink", () => {
  it("decodes a punycoded host back to what the member typed", () => {
    expect(displayWebLink("https://xn--mnchen-3ya.de/")).toBe(
      "https://münchen.de/"
    )
    expect(displayWebLink("https://www.xn--mnchen-3ya.de/x?q=1#a")).toBe(
      "https://www.münchen.de/x?q=1#a"
    )
  })

  it("decodes whatever script the host is in, by decision, not oversight", () => {
    // see the header of webLinkDisplay.ts: no script rule. this is the
    // homograph case, and it is decoded like any other.
    expect(displayWebLink("https://xn--80ak6aa92e.com/")).toBe(
      "https://аррӏе.com/"
    )
  })

  it("leaves an ascii url untouched", () => {
    for (const link of [
      "https://example.com/",
      "http://example.com/a[1]",
      "https://example.com:8080/a",
    ]) {
      expect(displayWebLink(link)).toBe(link)
    }
  })

  it("passes through anything it cannot parse", () => {
    expect(displayWebLink("not a url")).toBe("not a url")
    expect(displayWebLink("")).toBe("")
  })

  it("does not change what gets compared", () => {
    expect(urlKey(displayWebLink("https://xn--mnchen-3ya.de/"))).toBe(
      urlKey("https://xn--mnchen-3ya.de/")
    )
  })
})

describe("displayProfileWebLinks", () => {
  it("decodes links, affiliation urls and booking contacts", () => {
    const row = {
      name: "someone",
      links: [
        { url: "https://xn--mnchen-3ya.de/", service: "website" },
        { url: "https://example.com/", service: "website" },
      ],
      affiliations: [
        { name: "a collective", url: "https://xn--mnchen-3ya.de/" },
        { name: "no link", url: null },
      ],
      booking: [{ name: "agent", web_link: "https://xn--mnchen-3ya.de/" }],
    }

    expect(displayProfileWebLinks(row)).toEqual({
      name: "someone",
      links: [
        { url: "https://münchen.de/", service: "website" },
        { url: "https://example.com/", service: "website" },
      ],
      affiliations: [
        { name: "a collective", url: "https://münchen.de/" },
        { name: "no link", url: null },
      ],
      booking: [{ name: "agent", web_link: "https://münchen.de/" }],
    })
  })

  it("leaves a null group, or a restricted marker, alone", () => {
    const row = { links: null, affiliations: null, booking: "restricted" }
    expect(displayProfileWebLinks(row)).toEqual(row)
  })
})
