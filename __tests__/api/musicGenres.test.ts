/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { NextRequest } from "next/server"
import { admin } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// requireAdminSection calls auth inside auth-server, where a mocked auth would
// not reach it; this is the same check against the mock, as in admin.test.ts
jest.mock("@/lib/auth-server", () => {
  const { NextResponse } =
    jest.requireActual<typeof import("next/server")>("next/server")
  const { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } =
    jest.requireActual<typeof import("@/lib/adminAccess")>("@/lib/adminAccess")
  const auth = jest.fn()
  return {
    auth,
    requireAdminSection: async (section: string) => {
      const session = (await auth()) as {
        user?: { memberId?: string; role?: string }
      } | null
      const minimum =
        ADMIN_SECTION_MIN_LEVEL[section as keyof typeof ADMIN_SECTION_MIN_LEVEL]
      if (
        !session?.user?.memberId ||
        !hasAdminLevel(session.user.role as never, minimum)
      ) {
        return {
          denied: NextResponse.json(
            { error: "not authorized" },
            { status: 403 }
          ),
          session: null,
        }
      }
      return { denied: null, session, adminMemberId: session.user.memberId }
    },
  }
})

// the checks the music genre page's route makes before it writes
dbTests("music genres route", () => {
  let db: typeof import("@/db/db")
  let route: typeof import("@/app/api/admin/music-genres/route")
  let fieldsGenres: typeof import("@/db/models/fieldsGenresModel")
  const suffix = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
  const category = `test genre cat ${suffix}`
  const genre = `test genre ${suffix}`
  let memberId: number

  beforeAll(async () => {
    db = await import("@/db/db")
    route = await import("@/app/api/admin/music-genres/route")
    fieldsGenres = await import("@/db/models/fieldsGenresModel")
    const { auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    }
    const [{ member_id: adminId }] = await db.runQuery<{ member_id: string }>(
      `SELECT member_id::text FROM members WHERE admin_status = 'superadmin'
        ORDER BY member_id LIMIT 1`
    )
    auth.mockResolvedValue(admin({ memberId: adminId, role: "superadmin" }))
    // room for two more music genres
    ;[{ member_id: memberId }] = await db.runQuery<{ member_id: number }>(
      `SELECT m.member_id FROM members m
        WHERE m.member_status = 'member'
          AND (SELECT count(*) FROM fieldsgenres_conn c
                 JOIN fieldsgenres_v v USING (name)
                WHERE c.member_id = m.member_id AND v.path[1] = 'music genre') + 2
              <= (SELECT maximum FROM max_catalog
                   WHERE table_name = 'fieldsgenres_conn' AND type = 'music genre')
        ORDER BY m.member_id LIMIT 1`
    )
  })

  afterAll(async () => {
    await db.runQuery(
      `DELETE FROM fieldsgenres_conn WHERE name = ANY($1::text[])`,
      [[genre, category]]
    )
    await fieldsGenres.deleteEntry(genre)
    await fieldsGenres.deleteEntry(category)
    await db?.pool?.end()
  })

  const request = (method: string, body: object) =>
    new NextRequest("http://test.local/api/admin/music-genres", {
      method,
      body: JSON.stringify(body),
    })
  const post = (body: object) => route.POST(request("POST", body))
  const put = (body: object) => route.PUT(request("PUT", body))
  const remove = (body: object) => route.DELETE(request("DELETE", body))

  const answer = async (response: Response) => ({
    status: response.status,
    error: ((await response.json()) as { error?: string }).error,
  })

  const select = (name: string) =>
    db.runQuery(
      `INSERT INTO fieldsgenres_conn (member_id, name, rank) VALUES ($1, $2, 99)`,
      [memberId, name]
    )
  const unselect = (name: string) =>
    db.runQuery(`DELETE FROM fieldsgenres_conn WHERE name = $1`, [name])

  it("adds a category and a genre under it", async () => {
    expect((await post({ kind: "category", name: category })).status).toBe(200)
    expect(
      (await post({ kind: "genre", name: genre, parent: category })).status
    ).toBe(200)
    expect(await fieldsGenres.musicGenreEntryKind(genre)).toBe("genre")
  })

  it("refuses a name a genre or work field already has", async () => {
    const [{ name: workField }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
    for (const name of [genre, workField]) {
      expect(await answer(await post({ kind: "category", name }))).toEqual({
        status: 409,
        error: "that name is already used by another music genre or work field",
      })
    }
    expect((await put({ name: genre, newName: category })).status).toBe(409)
  })

  it("refuses a genre under a category that is gone", async () => {
    expect(
      await answer(
        await post({
          kind: "genre",
          name: `${genre} 2`,
          parent: `${category} gone`,
        })
      )
    ).toEqual({
      status: 400,
      error: "this category doesn't exist any more, please reload the page",
    })
    expect(await fieldsGenres.entryExists(`${genre} 2`)).toBe(false)
  })

  it("moves only genres", async () => {
    const [{ name: other }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'music genre' AND path[2] IS NOT NULL
          AND path[3] IS NULL AND name <> $1
        ORDER BY name LIMIT 1`,
      [category]
    )
    expect(
      await answer(await put({ name: category, newParent: other }))
    ).toEqual({
      status: 400,
      error: "only music genres can be moved to a category",
    })
  })

  it("keeps a category that still has genres", async () => {
    expect(await answer(await remove({ name: category }))).toEqual({
      status: 409,
      error: "this category still has music genres, move or delete them first",
    })
    expect(await fieldsGenres.entryExists(category)).toBe(true)
  })

  it("keeps a genre or a bare category members still use", async () => {
    await select(genre)
    try {
      expect(await answer(await remove({ name: genre }))).toEqual({
        status: 409,
        error: "this music genre is still used by members, it can't be deleted",
      })
    } finally {
      await unselect(genre)
    }
    expect((await remove({ name: genre })).status).toBe(200)

    await select(category)
    try {
      expect(await answer(await remove({ name: category }))).toEqual({
        status: 409,
        error:
          "this category is still selected by members, it can't be deleted",
      })
    } finally {
      await unselect(category)
    }
    expect((await remove({ name: category })).status).toBe(200)
    expect(await fieldsGenres.entryExists(category)).toBe(false)
  })
})
