/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { describe, expect, it } from "@jest/globals"
import { DataBaseError } from "@/db/db"
import {
  domainValueCount,
  forField,
  isAbortedTransaction,
} from "@/db/models/updateSettings"

const pgError = (code: string) => Object.assign(new Error("raw"), { code })

describe("forField", () => {
  it("attributes a failed write to the field it wrote", () => {
    const [error] = forField("aliases", [
      new DataBaseError("safe", { cause: pgError("23514") }),
    ])
    expect(error).toBeInstanceOf(DataBaseError)
    expect((error as DataBaseError).fields).toEqual(["aliases"])
    expect(error.message).toBe("safe")
    expect((error.cause as Error).message).toBe("raw")
  })

  // after the first failure in a transaction every later write fails with
  // 25P02. those only repeat the first error and must not outline their fields.
  it("names no field for an aborted transaction", () => {
    const aborted = new DataBaseError("safe", { cause: pgError("25P02") })
    expect(isAbortedTransaction(aborted)).toBe(true)
    const [error] = forField("links", [aborted])
    expect((error as DataBaseError).fields).toBeUndefined()
  })

  it("leaves a successful write alone", () => {
    expect(forField("links", [])).toEqual([])
  })
})

// the error names the domain and no value, so the count is what decides whether
// the member is told which field was wrong or asked to check all of them
describe("domainValueCount", () => {
  const booking = [
    ["agent", null, "a@b.at", null, "europe"],
    ["agency", "https://a.at/", null, null, "asia"],
  ]

  it("counts only the values that carry the domain", () => {
    expect(domainValueCount("booking_contact", booking, "link")).toBe(1)
    expect(domainValueCount("booking_contact", booking, "mail")).toBe(1)
    expect(domainValueCount("booking_contact", booking, "tel")).toBe(0)
  })

  it("reads the link of an affiliation row", () => {
    const affiliations = [
      ["a", "https://a.at/"],
      ["b", null],
      ["c", "https://c.at/"],
    ]
    expect(domainValueCount("affiliation", affiliations, "link")).toBe(2)
  })

  it("takes a flat web link list as it is", () => {
    expect(
      domainValueCount("link", ["https://a.at/", "https://b.at/"], "link")
    ).toBe(2)
  })

  // aliases, bands, locations, work fields and genres carry no domain
  it("is zero for a write that carries no domain", () => {
    expect(domainValueCount("alias", ["one", "two"], "link")).toBe(0)
    expect(domainValueCount("booking_contact", null, "link")).toBe(0)
  })
})
