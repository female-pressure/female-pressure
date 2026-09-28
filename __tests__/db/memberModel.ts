/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { afterAll, describe, expect, it, jest } from "@jest/globals"
import { DataBaseError, RolledBackErrors } from "@/db/db"
import type { Member } from "@/interfaces/Member"
import type { MemberRow } from "@/interfaces/models/members"
import { accountSetupErrors, toMember } from "@/db/models/memberModel"
import { camelCase } from "@/lib/camelCase"

// every column of a row, each with a value no other column has. Required<> makes
// the compiler insist on all of them, so a column added to MemberRow has to be
// added here too, and a field the mapper forgets or crosses shows up below.
const row: Required<MemberRow> = {
  member_id: 1,
  member_status: "member",
  admin_status: "superadmin",
  invited: "invited",
  email: "email@example.com",
  email_tobe: "tobe@example.com",
  slug: "slug",
  slug_raw: "slug-raw",
  slug_cnt: 2,
  comment: "comment",
  display_name: "display name",
  first_name: "first",
  last_name: "last",
  nickname: "nick",
  greeting_name: "greeting",
  phone: "+43 1",
  pronouns: "she/her",
  blurb: "blurb",
  year_deceased: 2020,
  special_gender: true,
  gender_explain: "explain",
  join_motive: "motive",
  created: "2026-01-01",
  approved: "2026-01-02",
  member_since: "2026-01-03",
  last_updated: "2026-01-04",
  locations: [{ name: "vienna – austria", geoId: "2761369" }],
  aliases: ["alias"],
  bands: ["band"],
  affiliations: [{ name: "affiliation", url: null }],
  links: [{ url: "https://example.com/", service: "weblink" }],
  booking: [
    {
      region: null,
      name: null,
      email: "b@example.com",
      webLink: null,
      phone: null,
    },
  ],
  genres: ["genre"],
  workfields: ["work field"],
  disclose: {
    email: "members",
    phone: "private",
    firstName: "members",
    lastName: "private",
    nickname: "members",
    pronouns: "public",
    blurb: "public",
  },
}

describe("toMember", () => {
  it("carries every column to its camelCase field, and nothing else", () => {
    const member = toMember(row)
    for (const [column, value] of Object.entries(row)) {
      expect(member[camelCase(column) as keyof Member]).toBe(value)
    }
    expect(Object.keys(member)).toHaveLength(Object.keys(row).length)
  })
})

// what the create-account and invite forms get after the rollback
describe("accountSetupErrors", () => {
  // genericDatabaseError logs through console.error
  const errorLog = jest.spyOn(console, "error").mockImplementation(() => {})
  afterAll(() => {
    errorLog.mockRestore()
  })

  it("keeps the refused sets and drops the aborted writes behind them", async () => {
    const refused = new DataBaseError("safe", { fields: ["locations"] })
    const aborted = new DataBaseError("safe", {
      cause: Object.assign(new Error("raw"), { code: "25P02" }),
    })
    expect(
      await accountSetupErrors(new RolledBackErrors([refused, aborted]))
    ).toEqual([refused])
  })

  it("passes an error it already knows through", async () => {
    const known = new DataBaseError("account could not be created")
    expect(await accountSetupErrors(known)).toEqual([known])
  })

  // a raise with `using column` names the column itself, so no catalog lookup
  it("outlines the members column postgres named, beside a reference", async () => {
    const [error] = await accountSetupErrors(
      Object.assign(new Error("raw"), {
        code: "P0001",
        table: "members",
        column: "first_name",
      })
    )
    expect(error.message).toMatch(
      /^your changes could not be saved because of an unexpected error \[code /
    )
    expect((error as DataBaseError).fields).toEqual(["firstName"])
    expect(errorLog).toHaveBeenCalled()
  })

  it("outlines nothing when postgres named no column", async () => {
    const [error] = await accountSetupErrors(
      Object.assign(new Error("raw"), { code: "40001" })
    )
    expect(error.message).toMatch(
      /^your changes could not be saved because of an unexpected error \[code /
    )
    expect((error as DataBaseError).fields).toBeUndefined()
  })
})
