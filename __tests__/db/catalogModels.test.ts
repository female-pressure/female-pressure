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
  })
})
