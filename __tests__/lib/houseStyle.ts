import { describe, expect, it } from "@jest/globals"
import { applyHouseStyle } from "@/lib/houseStyle"

describe("applyHouseStyle", () => {
  it("turns round brackets into square ones", () => {
    expect(applyHouseStyle("a (b) c")).toBe("a [b] c")
  })

  it("converts a tracklist line", () => {
    expect(
      applyHouseStyle(
        "Erika – Early Warning Starfield (Donato Dozzy Spiral Synthi Mix)"
      )
    ).toBe("Erika - Early Warning Starfield [Donato Dozzy Spiral Synthi Mix]")
  })

  it("turns every dash character into a hyphen", () => {
    expect(applyHouseStyle("a‐b‑c‒d–e—f―g")).toBe("a-b-c-d-e-f-g")
  })

  it("turns every dash entity into a hyphen", () => {
    expect(
      applyHouseStyle(
        "a&dash;b&hyphen;c&ndash;d&mdash;e&horbar;f&#8211;g&#8212;h&#x2013;i&#X2014;j"
      )
    ).toBe("a-b-c-d-e-f-g-h-i-j")
  })

  it("keeps the spacing around a dash", () => {
    expect(applyHouseStyle("sound—rooted")).toBe("sound-rooted")
    expect(applyHouseStyle("u.s. — mexico")).toBe("u.s. - mexico")
  })

  it("leaves other characters and entities alone", () => {
    expect(applyHouseStyle("3 − 2 &amp; 4 &#8210x &lt;live&gt;")).toBe(
      "3 − 2 &amp; 4 &#8210x &lt;live&gt;"
    )
  })

  it("leaves tags alone but converts the linked text", () => {
    expect(
      applyHouseStyle(
        '<a href="https://en.wikipedia.org/wiki/Foo_(band)" title="x–y">Foo (band) – live</a><br>'
      )
    ).toBe(
      '<a href="https://en.wikipedia.org/wiki/Foo_(band)" title="x–y">Foo [band] - live</a><br>'
    )
  })

  it("treats a lone < as text", () => {
    expect(applyHouseStyle("3 < 4 (really)")).toBe("3 < 4 [really]")
  })

  it("returns text with nothing to change as it is", () => {
    const text = "plain text, [already] fine - here"
    expect(applyHouseStyle(text)).toBe(text)
  })
})
