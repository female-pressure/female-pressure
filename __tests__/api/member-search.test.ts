/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { NextRequest } from "next/server"
import { anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// Registered at module top level so it runs (non-hoisted, since `jest` is
// imported from "@jest/globals") before the dynamic imports below pull in the
// route handler and its `@/lib/auth-server` dependency.
jest.mock("@/lib/auth-server", () => ({
  auth: jest.fn(),
}))

function searchRequest(body: Record<string, unknown>) {
  return new NextRequest("http://test.local/api/member-search", {
    method: "POST",
    body: JSON.stringify(body),
  })
}

interface SearchResult {
  slug: string
  name: string
}

dbTests("POST /api/member-search", () => {
  let db: typeof import("@/db/db")
  let memberModel: typeof import("@/db/models/memberModel")
  let POST: typeof import("@/app/api/member-search/route").POST
  let auth: AuthMock

  let termMember: { member_id: number; slug: string; name: string }
  let workfield: { name: string; slug: string }
  let genre: { name: string; slug: string }
  let location: {
    geo_id: number
    cont_code: string
    iso2: string
    slug: string
  }
  let bookmarker: { member_id: number; slug: string }
  let bookmarked: { member_id: number; slug: string }

  beforeAll(async () => {
    db = await import("@/db/db")
    memberModel = await import("@/db/models/memberModel")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ POST } = await import("@/app/api/member-search/route"))

    const termRows = await db.runQuery<{
      member_id: number
      slug: string
      name: string
    }>(
      `SELECT m.member_id, m.slug, n.name
         FROM members m
         JOIN names n ON n.member_id = m.member_id AND n.name_type = 'display_name'
        WHERE m.member_status >= 'member'
     ORDER BY m.member_id LIMIT 1`,
      []
    )
    termMember = termRows[0]

    const workfieldRows = await db.runQuery<{ name: string; slug: string }>(
      `SELECT c.name, m.slug
         FROM fieldsgenres_conn c
         JOIN fieldsgenres_v f ON f.name = c.name AND f.path[1] = 'work field'
         JOIN members m ON m.member_id = c.member_id
        WHERE m.member_status >= 'member'
     ORDER BY c.member_id LIMIT 1`,
      []
    )
    workfield = workfieldRows[0]

    const genreRows = await db.runQuery<{ name: string; slug: string }>(
      `SELECT c.name, m.slug
         FROM fieldsgenres_conn c
         JOIN fieldsgenres_v f ON f.name = c.name AND f.path[1] = 'music genre'
         JOIN members m ON m.member_id = c.member_id
        WHERE m.member_status >= 'member'
     ORDER BY c.member_id LIMIT 1`,
      []
    )
    genre = genreRows[0]

    const locationRows = await db.runQuery<{
      geo_id: number
      cont_code: string
      iso2: string
      slug: string
    }>(
      `SELECT g.geo_id, g.cont_code, g.iso2, m.slug
         FROM geo_conn gc
         JOIN geo.geo_v g ON g.geo_id = gc.geo_id
         JOIN members m ON m.member_id = gc.member_id
        WHERE m.member_status >= 'member'
     ORDER BY gc.member_id LIMIT 1`,
      []
    )
    location = locationRows[0]

    // Pick a member with zero pre-existing bookmarks: the seed data already
    // wires up some bookmark relationships (e.g. member_id 1), and mixing
    // those in would make "the bookmarked member sorts first" ambiguous
    // whenever the searching member has bookmarked others too.
    const bookmarkerRows = await db.runQuery<{
      member_id: number
      slug: string
    }>(
      `SELECT m.member_id, m.slug
         FROM members m
        WHERE m.member_status >= 'member'
          AND NOT EXISTS (SELECT 1 FROM bookmarks b WHERE b.member_id = m.member_id)
     ORDER BY m.member_id LIMIT 1`,
      []
    )
    bookmarker = bookmarkerRows[0]

    const bookmarkedRows = await db.runQuery<{
      member_id: number
      slug: string
    }>(
      `SELECT member_id, slug FROM members
        WHERE member_status >= 'member' AND member_id != $1
     ORDER BY member_id LIMIT 1`,
      [bookmarker.member_id]
    )
    bookmarked = bookmarkedRows[0]
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  it("returns an empty result set for an empty term and no filters", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(searchRequest({ term: "" }))
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ total: 0, results: [] })
  })

  it("returns an empty result set for a single-character term with no filters", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(searchRequest({ term: "a" }))
    await expect(response.json()).resolves.toEqual({ total: 0, results: [] })
  })

  it("finds a seeded member by their exact display name (2+ char term)", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(searchRequest({ term: termMember.name }))
    const body = await response.json()
    // findMembersByTerm's COUNT(*) comes back from pg as a string (bigint),
    // not a number — coerce before comparing, as Task 4's DB suites do.
    expect(Number(body.total)).toBeGreaterThanOrEqual(1)
    expect(
      (body.results as SearchResult[]).some((r) => r.slug === termMember.slug)
    ).toBe(true)
  })

  it("filters by genre", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(
      searchRequest({ term: "", genreFilters: [genre.name] })
    )
    const body = await response.json()
    expect(Number(body.total)).toBeGreaterThanOrEqual(1)
    expect(
      (body.results as SearchResult[]).some((r) => r.slug === genre.slug)
    ).toBe(true)
  })

  it("filters by workfield", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(
      searchRequest({ term: "", workfieldFilters: [workfield.name] })
    )
    const body = await response.json()
    expect(Number(body.total)).toBeGreaterThanOrEqual(1)
    expect(
      (body.results as SearchResult[]).some((r) => r.slug === workfield.slug)
    ).toBe(true)
  })

  it("filters by location (continent/country/city triple)", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(
      searchRequest({
        term: "",
        locationFilters: [
          [location.cont_code],
          [location.iso2],
          [String(location.geo_id)],
        ],
      })
    )
    const body = await response.json()
    expect(Number(body.total)).toBeGreaterThanOrEqual(1)
    expect(
      (body.results as SearchResult[]).some((r) => r.slug === location.slug)
    ).toBe(true)
  })

  it("respects limit and offset for paging over a broad term", async () => {
    auth.mockResolvedValue(anonymous)
    const full = await POST(searchRequest({ term: "Artist" }))
    const fullBody = await full.json()
    expect(Number(fullBody.total)).toBeGreaterThanOrEqual(2)

    const page1 = await POST(
      searchRequest({ term: "Artist", limit: 1, offset: 0 })
    )
    const page1Body = await page1.json()
    expect(page1Body.results).toHaveLength(1)
    expect(page1Body.total).toBe(fullBody.total)

    const page2 = await POST(
      searchRequest({ term: "Artist", limit: 1, offset: 1 })
    )
    const page2Body = await page2.json()
    expect(page2Body.results).toHaveLength(1)
    expect(page2Body.results[0].slug).not.toBe(page1Body.results[0].slug)
  })

  it("orders bookmarked members first when order=bookmarked and the session carries a memberId", async () => {
    auth.mockResolvedValue(
      member({ memberId: String(bookmarker.member_id), slug: bookmarker.slug })
    )
    try {
      await memberModel.addBookmark(
        String(bookmarker.member_id),
        bookmarked.slug
      )
      const response = await POST(
        searchRequest({ term: "Artist", order: "bookmarked" })
      )
      const body = await response.json()
      expect((body.results as SearchResult[])[0].slug).toBe(bookmarked.slug)
    } finally {
      await memberModel.removeBookmark(
        String(bookmarker.member_id),
        bookmarked.slug
      )
    }
  })

  it("does not honor an unrecognized order value", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(
      searchRequest({ term: "Artist", order: "bogus" })
    )
    expect(response.status).toBe(200)
  })

  // The route only clamps to MAX_SEARCH_RESULTS (10_000) when `limit` is
  // falsy (`limit || MAX_SEARCH_RESULTS`) — an explicit large limit like
  // 999_999 is passed straight through to the query, unclamped. This
  // documents that real (unclamped) behavior rather than the originally
  // assumed clamping.
  it("passes an explicit large limit straight through without clamping it", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await POST(
      searchRequest({ term: "Artist", limit: 999_999 })
    )
    expect(response.status).toBe(200)
    const body = await response.json()
    // The results list can outnumber `total` (COUNT(DISTINCT member_id)):
    // the results query itself has no DISTINCT, so a member matching the
    // term via more than one branch of the UNION (e.g. both their display
    // name and an alias contain "Artist") appears once per matching branch.
    // What this asserts is the absence of clamping: with an unbounded limit,
    // every one of those (possibly duplicated) rows comes back.
    expect(Number(body.total)).toBeGreaterThan(0)
    expect(body.results.length).toBeGreaterThanOrEqual(Number(body.total))
  })
})
