/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("geoModel", () => {
  let db: typeof import("@/db/db")
  let geoModel: typeof import("@/db/models/geoModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    geoModel = await import("@/db/models/geoModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("getCountries", () => {
    it("returns all countries ordered by name", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM geo.countries`,
        []
      )
      const countries = await geoModel.getCountries()
      expect(countries.length).toBe(Number(rows[0].count))
      const names = countries.map((c) => c.name)
      const dbSorted = (
        await db.runQuery<{ name: string }>(
          `SELECT unnest($1::text[]) AS name ORDER BY name`,
          [names]
        )
      ).map((r) => r.name)
      expect(names).toEqual(dbSorted)
    })
  })

  describe("getLocations", () => {
    it("returns continents with only countries/cities members are connected to", async () => {
      const { continents } = await geoModel.getLocations()
      expect(continents.length).toBeGreaterThan(0)
      const continent = continents[0]
      expect(continent).toHaveProperty("code")
      expect(continent.countries.length).toBeGreaterThan(0)
      const country = continent.countries[0]
      expect(country.cities.length).toBeGreaterThan(0)

      // every city returned must actually have a geo_conn row (WHERE EXISTS filter)
      const allCityIds = continents.flatMap((c) =>
        c.countries.flatMap((co) => co.cities.map((ci) => ci.geo_id))
      )
      const connectedRows = await db.runQuery<{ geo_id: string }>(
        `SELECT DISTINCT geo_id::text FROM geo_conn`,
        []
      )
      const connectedIds = new Set(connectedRows.map((r) => r.geo_id))
      expect(allCityIds.every((id) => connectedIds.has(id))).toBe(true)
      expect(allCityIds.length).toBe(connectedIds.size)
    })
  })

  describe("findLocationsByTerm", () => {
    it("finds a seeded city by a prefix of its name", async () => {
      const rows = await db.runQuery<{ geo_id: number; name: string }>(
        `SELECT geo_id, name FROM geo.geo_v WHERE duplicate_rank = 1 ORDER BY geo_id LIMIT 1`,
        []
      )
      const { geo_id, name } = rows[0]
      const prefix = name.slice(0, Math.max(3, Math.ceil(name.length / 2)))
      const results = await geoModel.findLocationsByTerm(prefix)
      expect(results.some((r) => String(r.geoId) === String(geo_id))).toBe(true)
    })

    it("returns an empty array for a term matching no city", async () => {
      const results = await geoModel.findLocationsByTerm("zzzzznonexistentcity")
      expect(results).toEqual([])
    })
  })
})
