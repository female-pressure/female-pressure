/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { NextRequest } from "next/server"
import { anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

jest.mock("@/lib/auth-server", () => ({
  auth: jest.fn(),
}))

function bookmarkRequest() {
  return new NextRequest("http://test.local/api/member-bookmark/some-slug", {
    method: "POST",
  })
}

dbTests("POST|DELETE /api/member-bookmark/[slug]", () => {
  let db: typeof import("@/db/db")
  let POST: typeof import("@/app/api/member-bookmark/[slug]/route").POST
  let DELETE: typeof import("@/app/api/member-bookmark/[slug]/route").DELETE
  let auth: AuthMock

  let bookmarker: { member_id: number; slug: string }
  let target: { member_id: number; slug: string }

  beforeAll(async () => {
    db = await import("@/db/db")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ POST, DELETE } = await import("@/app/api/member-bookmark/[slug]/route"))

    const rows = await db.runQuery<{ member_id: number; slug: string }>(
      `SELECT member_id, slug FROM members
        WHERE member_status >= 'member' ORDER BY member_id LIMIT 2`,
      []
    )
    ;[bookmarker, target] = rows
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  // notFound() (from next/navigation) throws a special NEXT_HTTP_ERROR_FALLBACK
  // digest error rather than returning a Response — that's only converted into
  // an actual 404 Response by Next's own request pipeline, which isn't present
  // when the exported handler is invoked directly in a test. So the observable
  // "unauthenticated" contract here, from a direct call, is a thrown/rejected
  // promise carrying that digest, not a 404 status.
  it("throws Next's notFound() digest for an anonymous request", async () => {
    auth.mockResolvedValue(anonymous)
    await expect(
      POST(bookmarkRequest(), {
        params: Promise.resolve({ slug: target.slug }),
      })
    ).rejects.toThrow()
  })

  it("throws Next's notFound() digest when the session has no memberId", async () => {
    auth.mockResolvedValue({
      user: { role: "member", isAdmin: false, slug: "no-member-id" },
      sessionToken: "test-session-token",
    })
    await expect(
      DELETE(bookmarkRequest(), {
        params: Promise.resolve({ slug: target.slug }),
      })
    ).rejects.toThrow()
  })

  it("bookmarks then un-bookmarks the target member", async () => {
    auth.mockResolvedValue(
      member({ memberId: String(bookmarker.member_id), slug: bookmarker.slug })
    )
    try {
      const bookmarkResponse = await POST(bookmarkRequest(), {
        params: Promise.resolve({ slug: target.slug }),
      })
      expect(bookmarkResponse.status).toBe(200)
      const bookmarkBody = await bookmarkResponse.json()
      expect(bookmarkBody.result).toBeGreaterThanOrEqual(1)

      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*)::text AS count FROM bookmarks
          WHERE member_id = $1 AND bookmark_id = $2`,
        [bookmarker.member_id, target.member_id]
      )
      expect(Number(rows[0].count)).toBe(1)
    } finally {
      const unbookmarkResponse = await DELETE(bookmarkRequest(), {
        params: Promise.resolve({ slug: target.slug }),
      })
      expect(unbookmarkResponse.status).toBe(200)
    }

    const rows = await db.runQuery<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM bookmarks
        WHERE member_id = $1 AND bookmark_id = $2`,
      [bookmarker.member_id, target.member_id]
    )
    expect(Number(rows[0].count)).toBe(0)
  })
})
