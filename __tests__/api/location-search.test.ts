/**
 * @jest-environment node
 */
import { describe, expect, it, beforeAll, afterAll } from "@jest/globals"
import { NextRequest } from "next/server"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

function locationRequest(body?: unknown) {
  return new NextRequest("http://test.local/api/location-search", {
    method: "POST",
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

dbTests("POST /api/location-search", () => {
  let db: typeof import("@/db/db")
  let POST: typeof import("@/app/api/location-search/route").POST
  let city: { geo_id: number; search_name: string }

  beforeAll(async () => {
    db = await import("@/db/db")
    ;({ POST } = await import("@/app/api/location-search/route"))

    const rows = await db.runQuery<{ geo_id: number; search_name: string }>(
      `SELECT geo_id, search_name
         FROM geo.geo_v
        WHERE duplicate_rank = 1
     ORDER BY geo_id LIMIT 1`,
      []
    )
    city = rows[0]
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  it("returns an empty result set for a term shorter than 2 characters", async () => {
    const response = await POST(locationRequest({ term: "a" }))
    await expect(response.json()).resolves.toEqual({ results: [] })
  })

  it("returns an empty result set when no term is provided", async () => {
    const response = await POST(locationRequest({}))
    await expect(response.json()).resolves.toEqual({ results: [] })
  })

  it("returns an empty result set for an unparsable body instead of erroring", async () => {
    const response = await POST(
      new NextRequest("http://test.local/api/location-search", {
        method: "POST",
        body: "not json",
      })
    )
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ results: [] })
  })

  it("finds a seeded location by a prefix of its search name", async () => {
    const prefix = city.search_name.slice(0, Math.max(2, 3))
    const response = await POST(locationRequest({ term: prefix }))
    const results = await response.json()
    expect(Array.isArray(results)).toBe(true)
    expect(
      results.some((r: { geoId: number }) => r.geoId === city.geo_id)
    ).toBe(true)
  })
})
