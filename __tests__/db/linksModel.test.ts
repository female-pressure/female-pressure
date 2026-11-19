/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("linksModel", () => {
  let db: typeof import("@/db/db")
  let linksModel: typeof import("@/db/models/linksModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    linksModel = await import("@/db/models/linksModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  describe("linkPageItems", () => {
    it("groups links by category title, ordered by cat_title and link_name", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(DISTINCT c.cat_title) AS count FROM categories c JOIN links l ON l.category = c.category`,
        []
      )
      const items = await linksModel.linkPageItems()
      expect(items.length).toBe(Number(rows[0].count))
      const titles = items.map((i) => i.cat_title)
      expect(titles).toEqual([...titles].sort())
      // the category key is the links page's url fragment
      expect(items[0]).toHaveProperty("category")
      expect(items[0].links.length).toBeGreaterThan(0)
      expect(items[0].links[0]).toHaveProperty("link_name")
      expect(items[0].links[0]).toHaveProperty("link")
    })
  })

  describe("linksAdminItems", () => {
    it("returns every link with its category title", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM links`,
        []
      )
      const items = await linksModel.linksAdminItems()
      expect(items.length).toBe(Number(rows[0].count))
      expect(items[0]).toHaveProperty("cat_title")
    })
  })

  describe("categoryItems / categoryItemsWithCounts", () => {
    it("returns all categories ordered by cat_title, with link counts", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM categories`,
        []
      )
      const items = await linksModel.categoryItems()
      expect(items.length).toBe(Number(rows[0].count))
      const titles = items.map((i) => i.cat_title)
      expect(titles).toEqual([...titles].sort())

      const withCounts = await linksModel.categoryItemsWithCounts()
      expect(withCounts.length).toBe(Number(rows[0].count))
      const known = withCounts.find((c) => c.link_count > 0)
      expect(known).toBeDefined()
    })
  })

  describe("linkExists / categoryExists / categoryHasLinks", () => {
    it("reflects seeded data and rejects made-up values", async () => {
      const rows = await db.runQuery<{ category: string; link_name: string }>(
        `SELECT category, link_name FROM links ORDER BY category, link_name LIMIT 1`,
        []
      )
      const { category, link_name } = rows[0]
      expect(await linksModel.linkExists(category, link_name)).toBe(true)
      expect(await linksModel.linkExists(category, "no-such-link")).toBe(false)
      expect(await linksModel.categoryExists(category)).toBe(true)
      expect(await linksModel.categoryExists("no-such-category")).toBe(false)
      expect(await linksModel.categoryHasLinks(category)).toBe(true)
    })
  })

  describe("insertLink / updateLink / deleteLink", () => {
    it("creates, updates and deletes a link", async () => {
      const suffix = uniqueSuffix()
      const categoryRows = await db.runQuery<{ category: string }>(
        `SELECT category FROM categories ORDER BY category LIMIT 1`,
        []
      )
      const category = categoryRows[0].category
      const linkName = `Test Link ${suffix}`
      const updatedName = `${linkName} updated`

      await linksModel.insertLink({
        category,
        link_name: linkName,
        link: "https://example.test/link",
        language: "en",
      })
      try {
        expect(await linksModel.linkExists(category, linkName)).toBe(true)

        // a save is refused unless it carries the row version the form read
        const adminRows = await linksModel.linksAdminItems()
        const version = adminRows.find(
          (row) => row.category === category && row.link_name === linkName
        )?.version
        expect(version).toBeDefined()

        const updated = await linksModel.updateLink(
          { category, link_name: linkName },
          {
            category,
            link_name: updatedName,
            link: "https://example.test/link-updated",
            language: "de",
          },
          version!
        )
        expect(updated).toBe("saved")
        expect(await linksModel.linkExists(category, linkName)).toBe(false)
        expect(await linksModel.linkExists(category, updatedName)).toBe(true)

        const deleted = await linksModel.deleteLink(category, updatedName)
        expect(deleted).toBe(true)
        expect(await linksModel.linkExists(category, updatedName)).toBe(false)

        const deletedAgain = await linksModel.deleteLink(category, updatedName)
        expect(deletedAgain).toBe(false)
      } finally {
        // deleteLink is a no-op (returns false) if already gone, so both
        // calls are safe backstops regardless of which name (pre- or
        // post-rename) survived an assertion failure above.
        await linksModel.deleteLink(category, linkName)
        await linksModel.deleteLink(category, updatedName)
      }
    })
  })

  describe("insertCategory / updateCategory / deleteCategory", () => {
    it("creates, updates and deletes a category with no links", async () => {
      const suffix = uniqueSuffix()
      const category = `test-category-${suffix}`

      await linksModel.insertCategory(category, "Test Category")
      try {
        expect(await linksModel.categoryExists(category)).toBe(true)
        expect(await linksModel.categoryHasLinks(category)).toBe(false)

        const updated = await linksModel.updateCategory(
          category,
          "Test Category Renamed"
        )
        expect(updated).toBe(true)
        const items = await linksModel.categoryItems()
        expect(items.find((i) => i.category === category)?.cat_title).toBe(
          "Test Category Renamed"
        )

        const deleted = await linksModel.deleteCategory(category)
        expect(deleted).toBe(true)
        expect(await linksModel.categoryExists(category)).toBe(false)
      } finally {
        // deleteCategory is a no-op (returns false) if already gone
        await linksModel.deleteCategory(category)
      }
    })
  })
})
