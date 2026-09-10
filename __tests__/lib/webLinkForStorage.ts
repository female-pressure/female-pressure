import { describe, expect, it } from "@jest/globals"
import { webLinkForStorage } from "@/lib/webLinkForStorage"
import {
  normalizeWebLink,
  urlKey,
  urlValidator,
} from "@/lib/validation/validators"

describe("webLinkForStorage", () => {
  it("decodes a punycoded host", () => {
    expect(webLinkForStorage("https://xn--mnchen-3ya.de/")).toBe(
      "https://münchen.de/"
    )
    expect(webLinkForStorage("https://www.xn--mnchen-3ya.de/x?q=1#a")).toBe(
      "https://www.münchen.de/x?q=1#a"
    )
  })

  it("decodes whatever script the host is in, by decision, not oversight", () => {
    // see the header of webLinkForStorage.ts: no script rule. this is the
    // homograph case, and it is decoded like any other.
    expect(webLinkForStorage("https://xn--80ak6aa92e.com/")).toBe(
      "https://аррӏе.com/"
    )
  })

  it("decodes both halves at once", () => {
    expect(webLinkForStorage("https://xn--mnchen-3ya.de/%C3%BCber%20uns")).toBe(
      "https://münchen.de/über uns"
    )
  })

  it("is what a field produces: typed, normalised, written, unchanged", () => {
    // the value saved by hand in the database on 2026-09-07, reached the way
    // the app reaches it: the field normalises on blur, the schema re-parses at
    // save, and the model decodes what it is handed. the field and the database
    // end up holding the same string.
    const typed = "http://münchen.de/über uns"
    expect(normalizeWebLink(typed)).toBe(typed)

    const parsed = urlValidator.parse(normalizeWebLink(typed))
    expect(parsed).toBe(typed)
    expect(webLinkForStorage(parsed)).toBe(typed)
  })

  it("decodes a pasted punycoded domain, which the field cannot", () => {
    const parsed = urlValidator.parse("https://xn--mnchen-3ya.de/über")
    expect(parsed).toBe("https://xn--mnchen-3ya.de/über")
    expect(webLinkForStorage(parsed)).toBe("https://münchen.de/über")
  })

  it("keeps the escapes the link domain requires", () => {
    // the 19 reserved escapes stay encoded, so the repairs made on blur
    // survive the write: a bare bracket and a lone percent sign.
    expect(webLinkForStorage("https://example.com/path%5B1%5D")).toBe(
      "https://example.com/path%5B1%5D"
    )
    expect(webLinkForStorage("https://example.com/100%25")).toBe(
      "https://example.com/100%25"
    )
  })

  it("leaves an ascii url with nothing to decode exactly as it is", () => {
    for (const link of [
      "https://example.com/",
      "https://www.example.com/a?q=1#top",
      "https://example.com:8080/a",
    ]) {
      expect(webLinkForStorage(link)).toBe(link)
    }
  })

  it("passes through anything it cannot parse", () => {
    expect(webLinkForStorage("not a url")).toBe("not a url")
    expect(webLinkForStorage("")).toBe("")
  })

  it("does not change what gets compared: urlKey folds the two spellings", () => {
    expect(urlKey(webLinkForStorage("https://xn--mnchen-3ya.de/"))).toBe(
      urlKey("https://xn--mnchen-3ya.de/")
    )
  })
})
