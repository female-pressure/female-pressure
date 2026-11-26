/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("catalog models", () => {
  let db: typeof import("@/db/db")
  let pronounsCatalogModel: typeof import("@/db/models/pronounsCatalogModel")
  let maxCatalogModel: typeof import("@/db/models/maxCatalogModel")
  let fieldsGenresModel: typeof import("@/db/models/fieldsGenresModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    pronounsCatalogModel = await import("@/db/models/pronounsCatalogModel")
    maxCatalogModel = await import("@/db/models/maxCatalogModel")
    fieldsGenresModel = await import("@/db/models/fieldsGenresModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  describe("pronounsCatalogModel.getPronouns", () => {
    it("returns every seeded pronoun as a flat string array", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM pronouns_catalog`,
        []
      )
      const pronouns = await pronounsCatalogModel.getPronouns()
      expect(pronouns.length).toBe(Number(rows[0].count))
      expect(pronouns.every((p) => typeof p === "string")).toBe(true)
    })
  })

  describe("maxCatalogModel", () => {
    it("getMaxCatalog assembles limits from every max_catalog row", async () => {
      const limits = await maxCatalogModel.getMaxCatalog()
      const rows = await db.runQuery<{ maximum: number | null }>(
        `SELECT maximum FROM max_catalog WHERE table_name = 'geo_conn' AND type = 'all'`,
        []
      )
      expect(limits.locations).toBe(rows[0].maximum)
      expect(limits.work_fields).toBeGreaterThan(0)
      expect(limits.genres).toBeGreaterThan(0)
    })

    it("getMaxCatalogInterval reads a specific interval row", async () => {
      const interval = await maxCatalogModel.getMaxCatalogInterval(
        "names",
        "slug_update"
      )
      expect(interval.months).toBe(6)
      expect(interval.days).toBe(0)
    })

    it("getMaxCatalogInterval throws for an unknown table_name/type pair", async () => {
      await expect(
        maxCatalogModel.getMaxCatalogInterval("no-such-table", "no-such-type")
      ).rejects.toThrow("no entry for no-such-table/no-such-type")
    })
  })

  describe("fieldsGenresModel", () => {
    it("workFieldCatalog returns every work-field category with its fields and member counts", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM fieldsgenres_v
          WHERE path[1] = 'work field' AND path[2] IS NOT NULL AND path[3] IS NULL`,
        []
      )
      const catalog = await fieldsGenresModel.workFieldCatalog()
      expect(catalog.length).toBe(Number(rows[0].count))
      const withFields = catalog.find((c) => c.fields.length > 0)
      expect(withFields).toBeDefined()
      expect(withFields!.field_count).toBe(withFields!.fields.length)
    })

    it("entryExists / workFieldEntryKind reflect the seeded hierarchy", async () => {
      const rows = await db.runQuery<{ name: string }>(
        `SELECT name FROM fieldsgenres_v
          WHERE path[1] = 'work field' AND path[3] IS NOT NULL ORDER BY name LIMIT 1`,
        []
      )
      const fieldName = rows[0].name
      expect(await fieldsGenresModel.entryExists(fieldName)).toBe(true)
      expect(await fieldsGenresModel.entryExists("no-such-entry")).toBe(false)
      expect(await fieldsGenresModel.workFieldEntryKind(fieldName)).toBe(
        "field"
      )

      const categoryRows = await db.runQuery<{ name: string }>(
        `SELECT name FROM fieldsgenres_v
          WHERE path[1] = 'work field' AND path[2] IS NOT NULL AND path[3] IS NULL
       ORDER BY name LIMIT 1`,
        []
      )
      const categoryName = categoryRows[0].name
      expect(await fieldsGenresModel.workFieldEntryKind(categoryName)).toBe(
        "category"
      )
      // music-genre names are outside the work-field subtree this function covers
      const genreRows = await db.runQuery<{ name: string }>(
        `SELECT name FROM fieldsgenres_v WHERE path[1] = 'music genre' AND path[3] IS NOT NULL LIMIT 1`,
        []
      )
      expect(
        await fieldsGenresModel.workFieldEntryKind(genreRows[0].name)
      ).toBeNull()
    })

    it("entryMemberCount / categoryChildCount reflect connections", async () => {
      const rows = await db.runQuery<{ name: string; count: string }>(
        `SELECT name, COUNT(*) AS count FROM fieldsgenres_conn
      GROUP BY name ORDER BY COUNT(*) DESC LIMIT 1`,
        []
      )
      expect(await fieldsGenresModel.entryMemberCount(rows[0].name)).toBe(
        Number(rows[0].count)
      )
      expect(await fieldsGenresModel.entryMemberCount("no-such-entry")).toBe(0)

      const categoryRows = await db.runQuery<{
        parent: string
        count: string
      }>(
        `SELECT parent, COUNT(*) AS count FROM fieldsgenres
      GROUP BY parent ORDER BY COUNT(*) DESC LIMIT 1`,
        []
      )
      expect(
        await fieldsGenresModel.categoryChildCount(categoryRows[0].parent)
      ).toBe(Number(categoryRows[0].count))
    })

    it("insertCategory / insertField / renameEntry / moveEntry / deleteEntry round-trip a new entry", async () => {
      const suffix = uniqueSuffix()
      const categoryName = `test-category-${suffix}`
      const fieldName = `test-field-${suffix}`
      const renamedField = `${fieldName}-renamed`

      try {
        await fieldsGenresModel.insertCategory(categoryName)
        expect(await fieldsGenresModel.entryExists(categoryName)).toBe(true)
        expect(await fieldsGenresModel.workFieldEntryKind(categoryName)).toBe(
          "category"
        )

        await fieldsGenresModel.insertField(fieldName, categoryName)
        expect(await fieldsGenresModel.entryExists(fieldName)).toBe(true)
        expect(await fieldsGenresModel.workFieldEntryKind(fieldName)).toBe(
          "field"
        )
        expect(await fieldsGenresModel.categoryChildCount(categoryName)).toBe(1)

        const renamed = await fieldsGenresModel.renameEntry(
          fieldName,
          renamedField
        )
        expect(renamed).toBe(true)
        expect(await fieldsGenresModel.entryExists(fieldName)).toBe(false)
        expect(await fieldsGenresModel.entryExists(renamedField)).toBe(true)

        const otherCategoryRows = await db.runQuery<{ name: string }>(
          `SELECT name FROM fieldsgenres_v
            WHERE path[1] = 'work field' AND path[2] IS NOT NULL AND path[3] IS NULL
              AND name != $1
         ORDER BY name LIMIT 1`,
          [categoryName]
        )
        const moved = await fieldsGenresModel.moveEntry(
          renamedField,
          otherCategoryRows[0].name
        )
        expect(moved).toBe(true)
        expect(await fieldsGenresModel.categoryChildCount(categoryName)).toBe(0)

        const deletedField = await fieldsGenresModel.deleteEntry(renamedField)
        expect(deletedField).toBe(true)
        const deletedCategory =
          await fieldsGenresModel.deleteEntry(categoryName)
        expect(deletedCategory).toBe(true)
        expect(await fieldsGenresModel.entryExists(categoryName)).toBe(false)

        const deletedAgain = await fieldsGenresModel.deleteEntry(categoryName)
        expect(deletedAgain).toBe(false)
      } finally {
        // deleteEntry is a no-op (returns false) if already gone. Children
        // must be deleted before the category (the self-referencing
        // fieldsgenres_parent_fkey has no ON DELETE CASCADE), so this
        // backstop clears both possible field names first, whichever one
        // survived an assertion failure above, then the category itself —
        // safe even if moveEntry already reparented the field elsewhere.
        await fieldsGenresModel.deleteEntry(fieldName)
        await fieldsGenresModel.deleteEntry(renamedField)
        await fieldsGenresModel.deleteEntry(categoryName)
      }
    })

    it("a music genre category is selectable itself and counts its members once", async () => {
      const suffix = uniqueSuffix()
      const category = `test-genre-category-${suffix}`
      const genre = `test-genre-${suffix}`
      // room for two more music genres
      const [{ member_id: memberId }] = await db.runQuery<{
        member_id: number
      }>(
        `SELECT m.member_id FROM members m
          WHERE m.member_status = 'member'
            AND (SELECT count(*) FROM fieldsgenres_conn c
                   JOIN fieldsgenres_v v USING (name)
                  WHERE c.member_id = m.member_id AND v.path[1] = 'music genre') + 2
                <= (SELECT maximum FROM max_catalog
                     WHERE table_name = 'fieldsgenres_conn' AND type = 'music genre')
          ORDER BY m.member_id LIMIT 1`
      )
      const select = (name: string) =>
        db.runQuery(
          `INSERT INTO fieldsgenres_conn (member_id, name, rank) VALUES ($1, $2, 99)`,
          [memberId, name]
        )
      const entry = async () =>
        (await fieldsGenresModel.musicGenreCatalog()).find(
          (c) => c.name === category
        )

      try {
        await fieldsGenresModel.insertGenreCategory(category)
        await fieldsGenresModel.insertGenre(genre, category)
        expect(await fieldsGenresModel.musicGenreEntryKind(category)).toBe(
          "category"
        )
        expect(await fieldsGenresModel.musicGenreEntryKind(genre)).toBe("genre")
        expect(await fieldsGenresModel.workFieldEntryKind(category)).toBeNull()
        expect(
          await db.runQuery(
            `SELECT name, connectable FROM fieldsgenres_v
              WHERE name = ANY($1::text[]) ORDER BY name`,
            [[category, genre]]
          )
        ).toEqual([
          { name: genre, connectable: true },
          { name: category, connectable: true },
        ])

        await select(category)
        expect(await entry()).toMatchObject({
          genre_count: 1,
          member_count: 1,
          family_member_count: 1,
          genres: [{ name: genre, member_count: 0 }],
        })

        await select(genre)
        expect(await entry()).toMatchObject({
          member_count: 1,
          family_member_count: 1,
          genres: [{ name: genre, member_count: 1 }],
        })
      } finally {
        await db.runQuery(
          `DELETE FROM fieldsgenres_conn WHERE name = ANY($1::text[])`,
          [[genre, category]]
        )
        await fieldsGenresModel.deleteEntry(genre)
        await fieldsGenresModel.deleteEntry(category)
      }
    })
  })

  // reorders the whole catalog, put back afterwards
  describe("pronounsCatalogModel: order, delete and restore", () => {
    const suffix = uniqueSuffix()
    const first = `zz first ${suffix}`
    const second = `zz second ${suffix}`
    let original: string[]

    beforeAll(async () => {
      original = await pronounsCatalogModel.getPronouns()
    })

    afterAll(async () => {
      await db.runQuery(
        `DELETE FROM pronouns_catalog WHERE pronouns = ANY($1::text[])`,
        [[first, second]]
      )
      await pronounsCatalogModel.updatePronounsOrder(original)
    })

    it("appends a new set at the end", async () => {
      await pronounsCatalogModel.insertPronounsSet(first)
      expect(await pronounsCatalogModel.pronounsSetExists(first)).toBe(true)
      const sets = await pronounsCatalogModel.getPronounsWithCounts()
      expect(sets.at(-1)).toMatchObject({ pronouns: first, member_count: 0 })
    })

    it("reorders in steps of ten, and the next new set still lands at the end", async () => {
      const ordered = [first, ...original]
      await pronounsCatalogModel.updatePronounsOrder(ordered)
      const sets = await pronounsCatalogModel.getPronounsWithCounts()
      expect(sets.map((p) => p.pronouns)).toEqual(ordered)
      expect(sets.map((p) => p.rank)).toEqual(
        ordered.map((_, i) => (i + 1) * 10)
      )

      await pronounsCatalogModel.insertPronounsSet(second)
      expect((await pronounsCatalogModel.getPronouns()).at(-1)).toBe(second)
    })

    it("refuses an order from before a change, and keeps the current one", async () => {
      const before = await pronounsCatalogModel.getPronouns()
      await expect(
        pronounsCatalogModel.updatePronounsOrder(original)
      ).rejects.toThrow("the pronouns catalog changed, please reload the page")
      expect(await pronounsCatalogModel.getPronouns()).toEqual(before)
    })

    it("puts a deleted set back between its neighbours", async () => {
      expect(await pronounsCatalogModel.deletePronounsSet(first)).toBe(true)
      expect(await pronounsCatalogModel.pronounsSetExists(first)).toBe(false)

      const rest = await pronounsCatalogModel.getPronouns()
      const ordered = [...rest.slice(0, 2), first, ...rest.slice(2)]
      await pronounsCatalogModel.restorePronounsSet(first, ordered)
      expect(await pronounsCatalogModel.getPronouns()).toEqual(ordered)
    })

    it("refuses to delete a set a member uses", async () => {
      const used = (await pronounsCatalogModel.getPronounsWithCounts()).find(
        (p) => p.member_count > 0
      )
      expect(used).toBeDefined()
      expect(
        await pronounsCatalogModel.pronounsSetMemberCount(used!.pronouns)
      ).toBe(used!.member_count)
      await expect(
        pronounsCatalogModel.deletePronounsSet(used!.pronouns)
      ).rejects.toThrow(/foreign key/)
      expect(await pronounsCatalogModel.pronounsSetExists(used!.pronouns)).toBe(
        true
      )
    })
  })

  describe("maxCatalogModel: maximums and intervals", () => {
    it("sets a maximum only where there is one, an interval only where there is one", async () => {
      expect(
        await maxCatalogModel.updateMaxCatalogInterval("names", "link", "1 day")
      ).toBe(false)
      expect(
        await maxCatalogModel.updateMaxCatalogMaximum("names", "slug_update", 3)
      ).toBe(false)

      const [{ interval }] = await db.runQuery<{ interval: string }>(
        `SELECT interval::text FROM max_catalog
          WHERE table_name = 'names' AND type = 'slug_update'`
      )
      try {
        expect(
          await maxCatalogModel.updateMaxCatalogInterval(
            "names",
            "slug_update",
            "7 months"
          )
        ).toBe(true)
        expect(
          await maxCatalogModel.getMaxCatalogInterval("names", "slug_update")
        ).toEqual({ months: 7, days: 0, minutes: 0 })
      } finally {
        await maxCatalogModel.updateMaxCatalogInterval(
          "names",
          "slug_update",
          interval
        )
      }
    })

    it("shows who holds more than a lowered maximum", async () => {
      const [{ maximum }] = await db.runQuery<{ maximum: number }>(
        `SELECT maximum FROM max_catalog WHERE table_name = 'names' AND type = 'link'`
      )
      const [{ member_id: memberId, links }] = await db.runQuery<{
        member_id: number
        links: number
      }>(
        `SELECT member_id, count(*)::int AS links FROM names
          WHERE name_type = 'link'
          GROUP BY member_id ORDER BY count(*) DESC, member_id LIMIT 1`
      )
      try {
        await maxCatalogModel.updateMaxCatalogMaximum(
          "names",
          "link",
          links - 1
        )
        expect(
          await maxCatalogModel.membersOverMaximum("names", "link")
        ).toContain(memberId)
        const usage = (await maxCatalogModel.getMaxCatalogUsage()).find(
          (u) => u.table_name === "names" && u.type === "link"
        )
        expect(usage?.highest).toBe(links)
      } finally {
        await maxCatalogModel.updateMaxCatalogMaximum("names", "link", maximum)
      }
    })

    it("describes an interval as postgres stores it", async () => {
      expect(await maxCatalogModel.describeInterval("90")).toMatchObject({
        positive: true,
        parts: { minutes: 1, seconds: 30 },
      })
      expect((await maxCatalogModel.describeInterval("0")).positive).toBe(false)
      expect((await maxCatalogModel.describeInterval("-1 day")).positive).toBe(
        false
      )
      await expect(
        maxCatalogModel.describeInterval("nonsense")
      ).rejects.toThrow()
    })

    it("compares an interval with a stored one", async () => {
      const [{ stored }] = await db.runQuery<{ stored: string }>(
        `SELECT interval::text AS stored FROM max_catalog
          WHERE table_name = 'names' AND type = 'slug_update'`
      )
      expect(
        await maxCatalogModel.compareWithInterval(
          "1 second",
          "names",
          "slug_update"
        )
      ).toEqual({ shorter: true, longer: false, stored })
      expect(
        await maxCatalogModel.compareWithInterval(
          stored,
          "names",
          "slug_update"
        )
      ).toEqual({ shorter: false, longer: false, stored })
      expect(
        await maxCatalogModel.compareWithInterval("1 day", "names", "link")
      ).toBeNull()
    })
  })
})
