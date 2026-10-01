import { describe, expect, it } from "@jest/globals"
import { fieldsWithDuplicates, isAlias } from "@/lib/validation/duplicates"

const affiliation = (name: string, url: string | null = null) => ({ name, url })
const link = (url: string) => ({ url, service: null })
const contact = (c: {
  name?: string | null
  region?: string | null
  email?: string | null
  phone?: string | null
  webLink?: string | null
}) => ({
  name: c.name ?? null,
  region: c.region ?? null,
  email: c.email ?? null,
  phone: c.phone ?? null,
  webLink: c.webLink ?? null,
})

const empty = {
  aliases: null,
  bands: null,
  affiliations: null,
  links: null,
  booking: null,
}

describe("fieldsWithDuplicates", () => {
  it("finds nothing on an empty profile", () => {
    expect(fieldsWithDuplicates(empty)).toEqual([])
  })

  it("finds nothing when every entry differs", () => {
    expect(
      fieldsWithDuplicates({
        ...empty,
        affiliations: [affiliation("hard wax"), affiliation("drömfakultäten")],
        links: [link("https://example.com/"), link("https://example.org/")],
      })
    ).toEqual([])
  })

  describe("aliases and bands", () => {
    it("flags a repeated alias regardless of case and surrounding space", () => {
      expect(
        fieldsWithDuplicates({ ...empty, aliases: ["Indigo", " indigo "] })
      ).toEqual(["aliases"])
    })

    it("flags a repeated band the same way", () => {
      expect(
        fieldsWithDuplicates({ ...empty, bands: ["Trio", "trio"] })
      ).toEqual(["bands"])
    })

    it("keeps distinct entries apart", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          aliases: ["indigo", "electric indigo"],
          bands: ["trio", "quartet"],
        })
      ).toEqual([])
    })

    // a band may be identical to the display name or to an alias — see the
    // name_type enum comment — so the two lists never collide with each other.
    it("does not compare aliases against bands", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          aliases: ["indigo"],
          bands: ["indigo"],
        })
      ).toEqual([])
    })
  })

  describe("affiliations", () => {
    it("flags a repeated name regardless of case and surrounding space", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          affiliations: [affiliation("Hard Wax"), affiliation("  hard wax ")],
        })
      ).toEqual(["affiliations"])
    })

    it("flags a repeated url even when the names differ", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          affiliations: [
            affiliation("one", "https://example.com"),
            affiliation("two", "https://www.example.com/"),
          ],
        })
      ).toEqual(["affiliations"])
    })

    it("ignores entries whose url is empty, so two blanks are not a duplicate", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          affiliations: [affiliation("one"), affiliation("two")],
        })
      ).toEqual([])
    })
  })

  describe("links", () => {
    it("flags two links that differ only by www or scheme", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          links: [link("http://www.example.com"), link("https://example.com/")],
        })
      ).toEqual(["links"])
    })

    it("keeps links apart when the path differs", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          links: [link("https://example.com/a"), link("https://example.com/b")],
        })
      ).toEqual([])
    })
  })

  describe("booking contacts", () => {
    it("flags two contacts with the same name and email", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          booking: [
            contact({ name: "agency", email: "book@example.com" }),
            contact({ name: "Agency", email: "BOOK@example.com" }),
          ],
        })
      ).toEqual(["booking"])
    })

    it("keeps contacts apart when the region differs", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          booking: [
            contact({
              name: "agency",
              email: "book@example.com",
              region: "europe",
            }),
            contact({
              name: "agency",
              email: "book@example.com",
              region: "asia",
            }),
          ],
        })
      ).toEqual([])
    })

    it("ignores contacts with no usable channel", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          booking: [contact({ name: "agency" }), contact({ name: "agency" })],
        })
      ).toEqual([])
    })

    it("uses the web link ahead of email and phone", () => {
      expect(
        fieldsWithDuplicates({
          ...empty,
          booking: [
            contact({
              webLink: "https://example.com",
              email: "a@example.com",
            }),
            contact({
              webLink: "https://www.example.com/",
              email: "b@example.com",
            }),
          ],
        })
      ).toEqual(["booking"])
    })
  })

  it("names every colliding group", () => {
    expect(
      fieldsWithDuplicates({
        aliases: ["one", "one"],
        bands: ["two", "two"],
        affiliations: [affiliation("one"), affiliation("one")],
        links: [link("https://example.com"), link("https://example.com")],
        booking: [
          contact({ phone: "+43 1 234" }),
          contact({ phone: "+43  1  234" }),
        ],
      })
    ).toEqual(["aliases", "bands", "affiliations", "links", "booking"])
  })
})

describe("isAlias", () => {
  it("matches a case variant", () => {
    expect(isAlias("DJ Foo", ["dj foo"])).toBe(true)
  })

  it("matches with surrounding spaces", () => {
    expect(isAlias("  dj foo ", ["dj foo"])).toBe(true)
  })

  it("is false without aliases", () => {
    expect(isAlias("dj foo", null)).toBe(false)
  })

  it("is false for an empty name", () => {
    expect(isAlias("  ", [""])).toBe(false)
  })
})
