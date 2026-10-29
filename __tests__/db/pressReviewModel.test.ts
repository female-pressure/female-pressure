/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("pressReviewModel", () => {
  let db: typeof import("@/db/db")
  let pressReviewModel: typeof import("@/db/models/pressReviewModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    pressReviewModel = await import("@/db/models/pressReviewModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  describe("pressReviewItems", () => {
    it("returns every press item ordered by date descending", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM press`,
        []
      )
      const items = await pressReviewModel.pressReviewItems()
      expect(items.length).toBe(Number(rows[0].count))
      const dates = items.map((i) => new Date(i.date).getTime())
      expect(dates).toEqual([...dates].sort((a, b) => b - a))
    })
  })

  describe("pressReviewExists", () => {
    it("is true for a seeded row and false for a made-up one", async () => {
      const rows = await db.runQuery<{
        date: string
        journal: string
        article: string
      }>(
        `SELECT date::text, journal, article FROM press ORDER BY date LIMIT 1`,
        []
      )
      const { date, journal, article } = rows[0]
      expect(
        await pressReviewModel.pressReviewExists(date, journal, article)
      ).toBe(true)
      expect(
        await pressReviewModel.pressReviewExists(
          date,
          journal,
          "no-such-article"
        )
      ).toBe(false)
    })
  })

  describe("insertPressReview / updatePressReview / deletePressReview", () => {
    it("creates, updates and deletes a press review", async () => {
      const suffix = uniqueSuffix()
      const date = "2027-02-01"
      const journal = `Test Journal ${suffix}`
      const article = `Test Article ${suffix}`
      const updatedArticle = `${article} updated`

      await pressReviewModel.insertPressReview({
        date,
        journal,
        article,
        art_link: "https://example.test/article",
        iso2: "DE",
        author: "Test Author",
      })
      try {
        expect(
          await pressReviewModel.pressReviewExists(date, journal, article)
        ).toBe(true)

        // a save is refused unless it carries the row version the form read,
        // so the test has to fetch it the way the admin list does
        const items = await pressReviewModel.pressReviewItems({
          withVersion: true,
        })
        const version = items.find(
          (item) => item.journal === journal && item.article === article
        )?.version
        expect(version).toBeDefined()

        const updated = await pressReviewModel.updatePressReview(
          { date, journal, article },
          {
            date,
            journal,
            article: updatedArticle,
            art_link: "https://example.test/article-updated",
            iso2: "AT",
            author: "Updated Author",
          },
          version!
        )
        expect(updated).toBe("saved")
        expect(
          await pressReviewModel.pressReviewExists(date, journal, article)
        ).toBe(false)
        expect(
          await pressReviewModel.pressReviewExists(
            date,
            journal,
            updatedArticle
          )
        ).toBe(true)

        const deleted = await pressReviewModel.deletePressReview(
          date,
          journal,
          updatedArticle
        )
        expect(deleted).toBe(true)
        expect(
          await pressReviewModel.pressReviewExists(
            date,
            journal,
            updatedArticle
          )
        ).toBe(false)

        const deletedAgain = await pressReviewModel.deletePressReview(
          date,
          journal,
          updatedArticle
        )
        expect(deletedAgain).toBe(false)
      } finally {
        // deletePressReview is a no-op (returns false) if already gone, so
        // both calls are safe backstops regardless of which key (pre- or
        // post-rename) survived an assertion failure above.
        await pressReviewModel.deletePressReview(date, journal, article)
        await pressReviewModel.deletePressReview(date, journal, updatedArticle)
      }
    })
  })
})
