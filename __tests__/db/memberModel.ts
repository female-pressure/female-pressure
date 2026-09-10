/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { describe, expect, it } from "@jest/globals"
import type { Member } from "@/interfaces/Member"
import type { MemberRow } from "@/interfaces/models/members"
import { toMember } from "@/db/models/memberModel"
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
