/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("randomMemberModel", () => {
  let db: typeof import("@/db/db")
  let randomMemberModel: typeof import("@/db/models/randomMemberModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    randomMemberModel = await import("@/db/models/randomMemberModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("getRandomMember", () => {
    it("returns a member with a location and slug that exist in the seed", async () => {
      const artist = await randomMemberModel.getRandomMember()
      expect(artist.slug).toBeTruthy()
      expect(artist.display_name).toBeTruthy()
      expect(artist.location).toContain(" - ")

      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE slug = $1`,
        [artist.slug]
      )
      expect(rows.length).toBe(1)
    })

    it("only ever returns members eligible via random_id() (has a location and workfield/genre)", async () => {
      // random_id() is opaque, so sample it a few times and check every
      // result is internally consistent rather than asserting a fixed id.
      for (let i = 0; i < 5; i++) {
        const artist = await randomMemberModel.getRandomMember()
        const rows = await db.runQuery<{
          has_geo: boolean
          has_fieldsgenres: boolean
        }>(
          `SELECT EXISTS (SELECT FROM geo_conn gc JOIN members m USING (member_id) WHERE m.slug = $1) AS has_geo
              , EXISTS (
                  SELECT FROM fieldsgenres_conn c
                  JOIN members m ON m.member_id = c.member_id
                  WHERE m.slug = $1
                ) AS has_fieldsgenres`,
          [artist.slug]
        )
        expect(rows[0].has_geo).toBe(true)
        expect(rows[0].has_fieldsgenres).toBe(true)
      }
    })
  })
})
