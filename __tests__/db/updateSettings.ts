/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { afterAll, beforeEach, describe, expect, it, jest } from "@jest/globals"
import { DataBaseError, type Executor } from "@/db/db"
import {
  domainValueCount,
  forField,
  isAbortedTransaction,
  updateSettings,
} from "@/db/models/updateSettings"
import {
  internalServerError,
  invalidUrlError,
} from "@/lib/validation/errorMessages"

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

// the catch in updateSettings is the one place the raw driver error is turned
// into something a form can carry. an executor that rejects drives it without
// a database.
describe("updateSettings", () => {
  const refusing = (error: Error) =>
    ({ query: () => Promise.reject(error) }) as unknown as Executor

  // logError writes through console.error
  const errorLog = jest.spyOn(console, "error").mockImplementation(() => {})
  beforeEach(() => {
    errorLog.mockClear()
  })
  afterAll(() => {
    errorLog.mockRestore()
  })

  // the first failure was logged with its own reference. the writes behind it
  // fail with 25P02 and say nothing about themselves, so a second, third and
  // fourth reference in the log would point at nothing.
  it("mints no reference and logs nothing for an aborted transaction", async () => {
    const errors = await updateSettings(
      "1",
      "names",
      "link",
      ["https://a.at/"],
      refusing(pgError("25P02"))
    )
    expect(errors).toHaveLength(1)
    expect(errors[0].message).toBe(internalServerError)
    expect(isAbortedTransaction(errors[0])).toBe(true)
    expect(errorLog).not.toHaveBeenCalled()
  })

  it("keeps the member's message for a refused value, and logs the drift", async () => {
    const refused = Object.assign(new Error("raw"), {
      code: "23514",
      dataType: "link",
    })
    const errors = await updateSettings(
      "1",
      "names",
      "link",
      ["https://a.at/"],
      refusing(refused)
    )
    expect(errors[0].message).toBe(invalidUrlError)
    expect(errorLog).toHaveBeenCalledTimes(1)
  })

  // the raise in f_max_watch sets `using column`, so pg names it and no catalog
  // lookup is needed. the group can then mark that input instead of all of them.
  it("carries a column the database named", async () => {
    const refused = Object.assign(new Error("raw"), {
      code: "23514",
      table: "names",
      column: "web_link",
      constraint: "names_web_link_check",
    })
    const [error] = await updateSettings(
      "1",
      "names",
      "booking_contact",
      [["agent", "https://a.at/", null, null, "europe"]],
      refusing(refused)
    )
    expect((error as DataBaseError).columns).toEqual(["web_link"])
    // and it survives being attributed to the form field
    expect((forField("booking", [error])[0] as DataBaseError).columns).toEqual([
      "web_link",
    ])
  })

  // a domain violation names the domain and nothing else, so there is no column
  // to look up and the group keeps the marking it has today
  it("carries no column for a domain violation", async () => {
    const [error] = await updateSettings(
      "1",
      "names",
      "link",
      ["https://a.at/"],
      refusing(
        Object.assign(new Error("raw"), { code: "23514", dataType: "link" })
      )
    )
    expect((error as DataBaseError).columns).toBeUndefined()
  })

  it("still mints a reference for a failure nobody can act on", async () => {
    const errors = await updateSettings(
      "1",
      "names",
      "link",
      ["https://a.at/"],
      refusing(pgError("23505"))
    )
    expect(errors[0].message).toMatch(/^an unexpected error occurred \[code /)
    expect(errorLog).toHaveBeenCalledTimes(1)
  })
})
