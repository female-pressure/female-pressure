/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { afterAll, beforeEach, describe, expect, it, jest } from "@jest/globals"
import { DataBaseError, type Executor } from "@/db/db"
import {
  domainValueCount,
  failedRank,
  forField,
  isAbortedTransaction,
  reachedMaximum,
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

  it("keeps the array position as the form row by default", () => {
    const [error] = forField("links", [
      new DataBaseError("safe", { rows: [2] }),
    ])
    expect((error as DataBaseError).rows).toEqual([2])
  })

  // affiliations without a name are left out of the array, so position 1 is
  // the form's row 2 when row 1 was empty
  it("maps the array position to the form row", () => {
    const formRows = [0, 2, 3]
    const [error] = forField(
      "affiliations",
      [new DataBaseError("safe", { rows: [1] })],
      (position) => formRows[position]
    )
    expect((error as DataBaseError).rows).toEqual([2])
  })

  it("marks no row for a position it cannot place", () => {
    const [error] = forField(
      "affiliations",
      [new DataBaseError("safe", { rows: [5] })],
      (position) => [0, 2][position]
    )
    expect((error as DataBaseError).rows).toBeUndefined()
  })
})

// in names the first three columns are member_id, name_type and rank, so the
// rank is the third value, whatever the later ones hold
describe("failedRank", () => {
  const withDetail = (detail: unknown) =>
    Object.assign(new Error("raw"), { detail })

  it("reads postgres's failing row", () => {
    expect(
      failedRank(
        withDetail(
          "Failing row contains (1, link, 3, null, https://a.at/, null, null, null, null)."
        )
      )
    ).toBe(3)
  })

  it("reads the failing row of a raise in max_watch", () => {
    expect(failedRank(withDetail("Failing row PK (1, alias, 2)"))).toBe(2)
  })

  // postgres does not quote values, so a comma in a name adds tokens — but
  // only after the rank
  it("is not misled by commas in later values", () => {
    expect(
      failedRank(
        withDetail(
          "Failing row contains (7, affiliation, 12, a, b (c), https://x.example/p,q, null)."
        )
      )
    ).toBe(12)
  })

  it("reads the first line only", () => {
    expect(
      failedRank(withDetail("something else\nFailing row PK (1, alias, 2)"))
    ).toBeUndefined()
    expect(
      failedRank(withDetail("Failing row PK (1, alias, 2)\nmore text"))
    ).toBe(2)
  })

  it("carries no rank for anything else", () => {
    expect(failedRank(withDetail("Key (member_id, name)=(1, x) exists."))).toBe(
      undefined
    )
    expect(failedRank(withDetail("Failing row PK (1, alias, x)"))).toBe(
      undefined
    )
    expect(failedRank(withDetail("Failing row PK (1, alias, 0)"))).toBe(
      undefined
    )
    expect(failedRank(withDetail(undefined))).toBeUndefined()
    expect(failedRank(null)).toBeUndefined()
  })
})

describe("reachedMaximum", () => {
  const raised = (hint: string | undefined, detail?: string) =>
    Object.assign(new Error("raw"), { hint, detail })

  it("reads the maximum a max_watch cap sends in DETAIL", () => {
    expect(
      reachedMaximum(
        raised(
          "maximum exceeded",
          "Failing row contains (1, vj, 4)\nmaximum: 3"
        )
      )
    ).toBe(3)
    expect(
      reachedMaximum(
        raised("maximum exceeded", "Failing row PK (1, link, 10)\nmaximum: 9")
      )
    ).toBe(9)
  })

  it("is undefined for any other error", () => {
    expect(
      reachedMaximum(
        raised("no delete of last link", "Failing row PK (1, link, 1)")
      )
    ).toBeUndefined()
    expect(
      reachedMaximum(raised(undefined, "Failing row contains (1, vj, 4)"))
    ).toBeUndefined()
    expect(reachedMaximum(raised("maximum exceeded"))).toBeUndefined()
    expect(reachedMaximum(null)).toBeUndefined()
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

// updateSettings' catch is the one place a driver error becomes something a
// form can carry; a rejecting executor drives it without a database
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

  // the first failure carries its own reference; the writes behind it fail
  // with 25P02 and would only add references pointing at nothing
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

  // the rank is the 1-based array position, so the row is rank - 1
  it("carries the row a names write was refused for", async () => {
    const refused = Object.assign(new Error("raw"), {
      code: "P0001",
      detail: "Failing row PK (1, link, 2)",
    })
    const [error] = await updateSettings(
      "1",
      "names",
      "link",
      ["https://a.at/", "https://b.at/"],
      refusing(refused)
    )
    expect((error as DataBaseError).rows).toEqual([1])
  })

  // max_watch's cap on geo_conn: member_id, geo_id, rank
  it("carries the row and the maximum of a refused geo_conn write", async () => {
    const refused = Object.assign(
      new Error(
        "maximum of 1 places exceeded. insert of geo_id 2 declined (member_id 1)"
      ),
      {
        code: "P0001",
        hint: "maximum exceeded",
        detail: "Failing row contains (1, 2, 2)\nmaximum: 1",
      }
    )
    const [error] = await updateSettings(
      "1",
      "geo_conn",
      "all",
      [1, 2],
      refusing(refused)
    )
    expect((error as DataBaseError).rows).toEqual([1])
    expect((error as DataBaseError).maximum).toBe(1)
    // and both survive being attributed to the form field
    const [attributed] = forField("locations", [error]) as DataBaseError[]
    expect(attributed.rows).toEqual([1])
    expect(attributed.maximum).toBe(1)
  })

  it("still mints a reference for a failure nobody can act on", async () => {
    const errors = await updateSettings(
      "1",
      "names",
      "link",
      ["https://a.at/"],
      refusing(pgError("23505"))
    )
    expect(errors[0].message).toMatch(
      /^your changes could not be saved because of an unexpected error \[code /
    )
    expect(errorLog).toHaveBeenCalledTimes(1)
  })
})
