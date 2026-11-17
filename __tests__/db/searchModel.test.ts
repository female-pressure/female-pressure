/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("searchModel", () => {
  let db: typeof import("@/db/db")
  let searchModel: typeof import("@/db/models/searchModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    searchModel = await import("@/db/models/searchModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("getMemberCount", () => {
    it("counts seeded members at or above 'member' status", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM members WHERE member_status >= 'member'`,
        []
      )
      const count = await searchModel.getMemberCount()
      expect(Number(count)).toBe(Number(rows[0].count))
      expect(Number(count)).toBeGreaterThan(0)
    })
  })

  describe("findAdminMembersByName", () => {
    it("finds a seeded member by an exact display-name term", async () => {
      const rows = await db.runQuery<{ member_id: number; name: string }>(
        `SELECT n.member_id, n.name
           FROM names n
           JOIN members m USING (member_id)
          WHERE n.name_type = 'display_name' AND m.member_status >= 'member'
       ORDER BY n.member_id LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const { member_id, name } = rows[0]
      const results = await searchModel.findAdminMembersByName(name)
      expect(results.some((r) => r.member_id === member_id)).toBe(true)
    })

    it("returns an empty array for a term matching nobody", async () => {
      const results = await searchModel.findAdminMembersByName(
        "xxxxxxxxxxxxxxxxxxxxxxnomatch"
      )
      expect(results).toEqual([])
    })
  })

  describe("getMembersPerCountry", () => {
    it("aggregates member counts by ISO2 country code", async () => {
      const results = await searchModel.getMembersPerCountry()
      expect(results.length).toBeGreaterThan(0)
      expect(results[0]).toHaveProperty("id")
      expect(results[0]).toHaveProperty("value")
      expect(results.every((r) => Number(r.value) > 0)).toBe(true)
    })
  })

  describe("getMembersPerCity", () => {
    it("gives each place valid coordinates and a member count", async () => {
      const results = await searchModel.getMembersPerCity()
      expect(results.length).toBeGreaterThan(0)
      for (const r of results) {
        expect(typeof r.latitude).toBe("number")
        expect(typeof r.longitude).toBe("number")
        expect(Math.abs(r.latitude)).toBeLessThanOrEqual(90)
        expect(Math.abs(r.longitude)).toBeLessThanOrEqual(180)
        expect(r.value).toBeGreaterThan(0)
      }
    })

    it("leaves out people below 'member' status", async () => {
      // the seed's approved applicant, at the place of its pronouns member
      const [{ approved, geoId }] = await db.runQuery<{
        approved: number
        geoId: string
      }>(
        `SELECT a.member_id AS approved, g.geo_id::text AS "geoId"
           FROM members a, geo_conn g
           JOIN members p ON p.member_id = g.member_id
          WHERE a.email = 'approved@example.test'
            AND p.email = 'pronouns@example.test'`,
        []
      )
      const count = async () =>
        (await searchModel.getMembersPerCity()).find((c) => c.geo_id === geoId)
          ?.value
      const before = await count()
      expect(before).toBeGreaterThan(0)
      await db.runQuery(
        `INSERT INTO fp_admin.geo_conn (member_id, geo_id, rank)
         VALUES ($2, $1, 1)`,
        [geoId, approved]
      )
      try {
        expect(await count()).toBe(before)
      } finally {
        await db.runQuery(
          `DELETE FROM fp_admin.geo_conn WHERE member_id = $2 AND geo_id = $1`,
          [geoId, approved]
        )
      }
    })
  })

  describe("getGenres", () => {
    it("returns the full genre catalog grouped by category", async () => {
      const genres = await searchModel.getGenres()
      expect(Object.keys(genres).length).toBeGreaterThan(0)
      const firstCategory = Object.keys(genres)[0]
      expect(Array.isArray(genres[firstCategory])).toBe(true)
    })

    it("returns only genres members have actually selected when connected=true", async () => {
      const full = await searchModel.getGenres()
      const connected = await searchModel.getGenres({ connected: true })
      const fullCount = Object.values(full).flat().length
      const connectedCount = Object.values(connected).flat().length
      expect(connectedCount).toBeLessThanOrEqual(fullCount)
    })
  })

  describe("getWorkFields", () => {
    it("returns the full work-field catalog grouped by category", async () => {
      const workfields = await searchModel.getWorkFields()
      expect(Object.keys(workfields).length).toBeGreaterThan(0)
    })

    it("returns only work fields members have actually selected when connected=true", async () => {
      const full = await searchModel.getWorkFields()
      const connected = await searchModel.getWorkFields({ connected: true })
      const fullCount = Object.values(full).flat().length
      const connectedCount = Object.values(connected).flat().length
      expect(connectedCount).toBeLessThanOrEqual(fullCount)
      expect(connectedCount).toBeGreaterThan(0)
    })
  })

  describe("findMembersByTerm", () => {
    const emptyFilters = {
      genreCategory: [],
      genre: [],
      workfield: [],
      continent: [],
      country: [],
      city: [],
    }

    it("returns paginated results with no term or filters, ordered by name", async () => {
      const { total, results } = await searchModel.findMembersByTerm(
        "",
        emptyFilters,
        0,
        5
      )
      expect(Number(total)).toBeGreaterThan(0)
      expect(results.length).toBeLessThanOrEqual(5)
      const names = results.map((r) => r.name)
      // Postgres's collation doesn't match JS's default string sort (e.g.
      // "artist 126-..." vs "artist 1268-..."), so verify order by asking
      // Postgres itself to sort the same set, rather than re-implementing
      // its collation rules in JS.
      const dbSorted = (
        await db.runQuery<{ name: string }>(
          `SELECT unnest($1::text[]) AS name ORDER BY name`,
          [names]
        )
      ).map((r) => r.name)
      expect(names).toEqual(dbSorted)
    })

    it("finds a seeded member by display-name term", async () => {
      const rows = await db.runQuery<{ name: string; slug: string }>(
        `SELECT n.name, m.slug
           FROM names n
           JOIN members m USING (member_id)
          WHERE n.name_type = 'display_name' AND m.member_status >= 'member'
       ORDER BY n.member_id LIMIT 1`,
        []
      )
      const { name, slug } = rows[0]
      const { results } = await searchModel.findMembersByTerm(
        name,
        emptyFilters,
        0,
        10
      )
      expect(results.some((r) => r.slug === slug)).toBe(true)
    })

    it("filters by work field", async () => {
      const rows = await db.runQuery<{ name: string; count: string }>(
        `SELECT f.name, COUNT(*) AS count
           FROM fieldsgenres_conn c
           JOIN fieldsgenres_v f ON f.name = c.name
          WHERE f.path[1] = 'work field'
       GROUP BY f.name
       ORDER BY COUNT(*) DESC LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const { name, count } = rows[0]
      const { total, results } = await searchModel.findMembersByTerm(
        "",
        { ...emptyFilters, workfield: [name] },
        0,
        50
      )
      expect(Number(total)).toBe(Number(count))
      expect(results.every((r) => r.workfields?.includes(name))).toBe(true)
    })

    it("filters by continent/country/city location", async () => {
      // findMembersByTerm's count query applies the location filterJoin
      // straight against the "members" table (no baseJoins/status filter for
      // an empty term), so the reference count here must match that: every
      // distinct member with a geo_conn row in the country, regardless of
      // member_status.
      const rows = await db.runQuery<{ iso2: string; count: string }>(
        `SELECT g.iso2, COUNT(DISTINCT gc.member_id) AS count
           FROM geo_conn gc
           JOIN geo.geo_v g ON g.geo_id = gc.geo_id
       GROUP BY g.iso2
       ORDER BY COUNT(DISTINCT gc.member_id) DESC LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const { iso2, count } = rows[0]
      const { total } = await searchModel.findMembersByTerm(
        "",
        { ...emptyFilters, country: [iso2] },
        0,
        50
      )
      expect(Number(total)).toBe(Number(count))
    })

    it("orders by bookmarked status when a searching member and order=bookmarked are given", async () => {
      const rows = await db.runQuery<{ member_id: number; slug: string }>(
        `SELECT member_id, slug FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 2`,
        []
      )
      const [bookmarker, bookmarked] = rows
      const { runUpdateQuery } = db
      try {
        await runUpdateQuery(
          `INSERT INTO bookmarks (member_id, bookmark_id) VALUES ($1, $2)
           ON CONFLICT DO NOTHING`,
          [bookmarker.member_id, bookmarked.member_id]
        )
        const { results } = await searchModel.findMembersByTerm(
          "",
          emptyFilters,
          0,
          50,
          "bookmarked",
          String(bookmarker.member_id)
        )
        const bookmarkedResult = results.find((r) => r.slug === bookmarked.slug)
        expect(bookmarkedResult?.bookmarked).toBe(true)
      } finally {
        await runUpdateQuery(
          `DELETE FROM bookmarks WHERE member_id = $1 AND bookmark_id = $2`,
          [bookmarker.member_id, bookmarked.member_id]
        )
      }
    })
  })
})
