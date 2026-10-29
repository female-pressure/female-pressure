/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

jest.mock("@/lib/auth-server", () => ({
  auth: jest.fn(),
}))

function profileRequest(query: string) {
  return new Request(`http://test.local/api/profile-preview?${query}`)
}

// NOTE: despite this test file being named after the /api/member-profile
// route, the getMemberProfileData/auth-gated handler with slug/access query
// params actually lives on disk at src/app/api/profile-preview/route.ts —
// and src/app/api/member-profile/route.ts is the simple getIconLinks handler
// tested in profile-preview.test.ts. The two route folders' contents are
// swapped relative to what their names suggest; this file (and
// profile-preview.test.ts) import from the real path for the behavior each
// file actually exercises, so the *.test.ts filenames still line up with the
// route-name list in the task brief.
dbTests("GET /api/profile-preview (getMemberProfileData handler)", () => {
  let db: typeof import("@/db/db")
  let GET: typeof import("@/app/api/profile-preview/route").GET
  let auth: AuthMock

  let viewer: { member_id: number; slug: string }
  let target: { member_id: number; slug: string }

  beforeAll(async () => {
    db = await import("@/db/db")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ GET } = await import("@/app/api/profile-preview/route"))

    const rows = await db.runQuery<{ member_id: number; slug: string }>(
      `SELECT member_id, slug FROM members
        WHERE member_status >= 'member' ORDER BY member_id LIMIT 2`,
      []
    )
    ;[viewer, target] = rows
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  it("rejects an anonymous request", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await GET(profileRequest(`slug=${target.slug}`))
    expect(response.status).toBe(401)
    await expect(response.json()).resolves.toEqual({ error: "unauthorized" })
  })

  it("rejects a session without a memberId", async () => {
    auth.mockResolvedValue({
      user: { role: "member", isAdmin: false, slug: "no-member-id" },
      sessionToken: "test-session-token",
    })
    const response = await GET(profileRequest(`slug=${target.slug}`))
    expect(response.status).toBe(400)
    const body = await response.json()
    expect(body.error).toBe("invalid session user id")
  })

  it("returns public profile data for another member's slug", async () => {
    auth.mockResolvedValue(
      member({ memberId: String(viewer.member_id), slug: viewer.slug })
    )
    const response = await GET(
      profileRequest(`slug=${target.slug}&access=public`)
    )
    expect(response.status).toBe(200)
    const body = await response.json()
    expect(body.slug).toBe(target.slug)
    // Unlike the model-level unit test (which passes an empty-string
    // memberId to represent "no known viewer" and gets `is_bookmarked: null`
    // back), this route always forwards the *real* signed-in memberId
    // regardless of the `access` query param — "public" here only affects
    // which disclosure-gated fields are revealed, not bookmark state. A
    // logged-in viewer who hasn't bookmarked the target sees `false`.
    expect(body.is_bookmarked).toBe(false)
  })

  it("returns self-mode data (including bookmark state) for the viewer's own slug", async () => {
    auth.mockResolvedValue(
      member({ memberId: String(viewer.member_id), slug: viewer.slug })
    )
    const response = await GET(
      profileRequest(`slug=${viewer.slug}&access=private`)
    )
    expect(response.status).toBe(200)
    const body = await response.json()
    expect(body.slug).toBe(viewer.slug)
    expect(body.is_bookmarked).toBe(false)
  })

  it("returns null (200) for an unknown slug", async () => {
    auth.mockResolvedValue(
      member({ memberId: String(viewer.member_id), slug: viewer.slug })
    )
    const response = await GET(profileRequest(`slug=no-such-slug-at-all`))
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toBeNull()
  })
})
