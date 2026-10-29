/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { NextRequest } from "next/server"
import { anonymous, member, admin } from "./personas"
import type { AuthMock } from "./personas"
import type { Role } from "@/interfaces/Role"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// The admin routes gate through requireAdminSection, which reads the session
// via this module's own auth() - so mocking the auth export alone never
// reaches it. The mock reimplements the gate's two refusals on top of the
// mocked auth, using the real level table and message, so the matrix below
// still exercises the thresholds the routes actually apply.
jest.mock("@/lib/auth-server", () => {
  const { NextResponse } =
    jest.requireActual<typeof import("next/server")>("next/server")
  const { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } =
    jest.requireActual<typeof import("@/lib/adminAccess")>("@/lib/adminAccess")
  const { notLoggedInProblem } =
    jest.requireActual<typeof import("@/lib/sessionEnded")>(
      "@/lib/sessionEnded"
    )
  const auth = jest.fn()
  return {
    auth,
    requireAdminSection: async (section: string) => {
      const session = (await auth()) as {
        user?: { memberId?: string; role?: Role }
      } | null
      if (!session?.user?.memberId) {
        return {
          denied: NextResponse.json(
            { error: notLoggedInProblem },
            { status: 401 }
          ),
          session: null,
        }
      }
      const minimum =
        ADMIN_SECTION_MIN_LEVEL[section as keyof typeof ADMIN_SECTION_MIN_LEVEL]
      if (!hasAdminLevel(session.user.role, minimum)) {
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

function jsonRequest(url: string, method: string, body?: unknown) {
  return new NextRequest(`http://test.local${url}`, {
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

function uniqueSuffix() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

dbTests("admin endpoints: gating matrix + representative branches", () => {
  let db: typeof import("@/db/db")
  let linksModel: typeof import("@/db/models/linksModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let auth: AuthMock

  let linksPOST: typeof import("@/app/api/admin/links/route").POST
  let linksPUT: typeof import("@/app/api/admin/links/route").PUT
  let linksDELETE: typeof import("@/app/api/admin/links/route").DELETE
  let joinRequestsGET: typeof import("@/app/api/admin/join-requests/route").GET
  let lockGET: typeof import("@/app/api/admin/member/[memberId]/lock/route").GET
  let lockPOST: typeof import("@/app/api/admin/member/[memberId]/lock/route").POST
  let lockDELETE: typeof import("@/app/api/admin/member/[memberId]/lock/route").DELETE

  let category: string
  let adminId: string
  let otherAdminId: string
  let memberId: string
  let lockTargetId: string

  beforeAll(async () => {
    db = await import("@/db/db")
    linksModel = await import("@/db/models/linksModel")
    memberModel = await import("@/db/models/memberModel")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({
      POST: linksPOST,
      PUT: linksPUT,
      DELETE: linksDELETE,
    } = await import("@/app/api/admin/links/route"))
    ;({ GET: joinRequestsGET } =
      await import("@/app/api/admin/join-requests/route"))
    ;({
      GET: lockGET,
      POST: lockPOST,
      DELETE: lockDELETE,
    } = await import("@/app/api/admin/member/[memberId]/lock/route"))

    const categoryRows = await db.runQuery<{ category: string }>(
      `SELECT category FROM categories ORDER BY category LIMIT 1`,
      []
    )
    category = categoryRows[0].category

    const adminRows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members
        WHERE admin_status IS NOT NULL ORDER BY member_id LIMIT 2`,
      []
    )
    adminId = String(adminRows[0].member_id)
    otherAdminId = String(adminRows[1].member_id)

    const memberRows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members
        WHERE member_status = 'member' AND admin_status IS NULL
     ORDER BY member_id LIMIT 2`,
      []
    )
    memberId = String(memberRows[0].member_id)
    lockTargetId = String(memberRows[1].member_id)
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("gating matrix (401 anonymous / member forbidden / 200 admin)", () => {
    it("POST /api/admin/links: 401 anonymous, 403 member, 200 admin", async () => {
      auth.mockResolvedValue(anonymous)
      const anonResponse = await linksPOST(
        jsonRequest("/api/admin/links", "POST", {
          category,
          link_name: `matrix-${uniqueSuffix()}`,
          link: "https://example.test",
          language: "en",
        })
      )
      expect(anonResponse.status).toBe(401)

      auth.mockResolvedValue(member({ memberId }))
      const memberResponse = await linksPOST(
        jsonRequest("/api/admin/links", "POST", {
          category,
          link_name: `matrix-${uniqueSuffix()}`,
          link: "https://example.test",
          language: "en",
        })
      )
      expect(memberResponse.status).toBe(403)

      const linkName = `matrix-${uniqueSuffix()}`
      auth.mockResolvedValue(admin({ memberId: adminId }))
      try {
        const adminResponse = await linksPOST(
          jsonRequest("/api/admin/links", "POST", {
            category,
            link_name: linkName,
            link: "https://example.test",
            language: "en",
          })
        )
        expect(adminResponse.status).toBe(200)
      } finally {
        await linksModel.deleteLink(category, linkName)
      }
    })

    it("GET /api/admin/join-requests: 401 anonymous, 403 non-admin member, 200 admin", async () => {
      auth.mockResolvedValue(anonymous)
      expect((await joinRequestsGET()).status).toBe(401)

      auth.mockResolvedValue(member({ memberId }))
      expect((await joinRequestsGET()).status).toBe(403)

      auth.mockResolvedValue(admin({ memberId: adminId }))
      const adminResponse = await joinRequestsGET()
      expect(adminResponse.status).toBe(200)
      const body = await adminResponse.json()
      expect(Array.isArray(body.requests)).toBe(true)
    })

    it("GET /api/admin/member/[memberId]/lock: 401 anonymous, 403 member, 200 admin", async () => {
      const params = { params: Promise.resolve({ memberId: lockTargetId }) }

      auth.mockResolvedValue(anonymous)
      expect((await lockGET(jsonRequest("", "GET"), params)).status).toBe(401)

      auth.mockResolvedValue(member({ memberId }))
      expect((await lockGET(jsonRequest("", "GET"), params)).status).toBe(403)

      auth.mockResolvedValue(admin({ memberId: adminId }))
      const adminResponse = await lockGET(jsonRequest("", "GET"), params)
      expect(adminResponse.status).toBe(200)
      const body = await adminResponse.json()
      expect(typeof body.result).toBe("boolean")
    })
  })

  describe("admin/links: representative branches beyond the gating matrix", () => {
    it("rejects an invalid body with 400", async () => {
      auth.mockResolvedValue(admin({ memberId: adminId }))
      const response = await linksPOST(
        jsonRequest("/api/admin/links", "POST", { category: "" })
      )
      expect(response.status).toBe(400)
    })

    it("rejects a nonexistent category with 400", async () => {
      auth.mockResolvedValue(admin({ memberId: adminId }))
      const response = await linksPOST(
        jsonRequest("/api/admin/links", "POST", {
          category: `no-such-category-${uniqueSuffix()}`,
          link_name: `matrix-${uniqueSuffix()}`,
          link: "https://example.test",
          language: "en",
        })
      )
      expect(response.status).toBe(400)
    })

    it("rejects a duplicate (category, link_name) with 409", async () => {
      const linkName = `dup-${uniqueSuffix()}`
      auth.mockResolvedValue(admin({ memberId: adminId }))
      try {
        const first = await linksPOST(
          jsonRequest("/api/admin/links", "POST", {
            category,
            link_name: linkName,
            link: "https://example.test",
            language: "en",
          })
        )
        expect(first.status).toBe(200)

        const second = await linksPOST(
          jsonRequest("/api/admin/links", "POST", {
            category,
            link_name: linkName,
            link: "https://example.test/other",
            language: "en",
          })
        )
        expect(second.status).toBe(409)
      } finally {
        await linksModel.deleteLink(category, linkName)
      }
    })

    it("DELETE returns 404 for a link that doesn't exist", async () => {
      auth.mockResolvedValue(admin({ memberId: adminId }))
      const response = await linksDELETE(
        jsonRequest("/api/admin/links", "DELETE", {
          category,
          link_name: `no-such-link-${uniqueSuffix()}`,
        })
      )
      expect(response.status).toBe(404)
    })

    it("PUT returns 404 when the original link doesn't exist", async () => {
      auth.mockResolvedValue(admin({ memberId: adminId }))
      const linkName = `missing-${uniqueSuffix()}`
      const response = await linksPUT(
        jsonRequest("/api/admin/links", "PUT", {
          // the route requires the version the form loaded; any value will do
          // here, the row is missing either way
          original: { category, link_name: linkName, version: "stale" },
          item: {
            category,
            link_name: linkName,
            link: "https://example.test",
            language: "en",
          },
        })
      )
      expect(response.status).toBe(404)
    })
  })

  describe("admin/member/[memberId]/lock: lock/unlock cycle", () => {
    it("locks then unlocks the target member's record", async () => {
      const params = { params: Promise.resolve({ memberId: lockTargetId }) }

      // isMemberRecordLocked excludes locks held by the requesting admin
      // themselves ("locked by someone else"), so the GET status checks use a
      // *different* admin than the one performing the lock/unlock, otherwise
      // "locked" would read back as false even while genuinely locked.
      auth.mockResolvedValue(admin({ memberId: otherAdminId }))
      const before = await lockGET(jsonRequest("", "GET"), params)
      expect((await before.json()).result).toBe(false)

      let token = ""
      try {
        auth.mockResolvedValue(admin({ memberId: adminId }))
        const lockResponse = await lockPOST(jsonRequest("", "POST"), params)
        expect(lockResponse.status).toBe(200)
        token = (await lockResponse.json()).token
        expect(await memberModel.isRecordLockedByAdmin(lockTargetId)).toBe(true)

        auth.mockResolvedValue(admin({ memberId: otherAdminId }))
        const after = await lockGET(jsonRequest("", "GET"), params)
        expect((await after.json()).result).toBe(true)
      } finally {
        auth.mockResolvedValue(admin({ memberId: adminId }))
        await lockDELETE(jsonRequest(`?token=${token}`, "DELETE"), params)
      }
      expect(await memberModel.isRecordLockedByAdmin(lockTargetId)).toBe(false)
    })

    it("refuses an unlock without a valid token", async () => {
      const params = { params: Promise.resolve({ memberId: lockTargetId }) }
      auth.mockResolvedValue(admin({ memberId: adminId }))

      for (const query of ["", "?token=", "?token=abc"]) {
        const response = await lockDELETE(jsonRequest(query, "DELETE"), params)
        expect(response.status).toBe(400)
      }
    })

    it("returns a token on lock and the own lock's state on GET ?own", async () => {
      const params = { params: Promise.resolve({ memberId: lockTargetId }) }
      const ownState = async (id: string) => {
        auth.mockResolvedValue(admin({ memberId: id }))
        const response = await lockGET(jsonRequest("?own=1", "GET"), params)
        return (await response.json()).state
      }

      let token = ""
      try {
        auth.mockResolvedValue(admin({ memberId: adminId }))
        const body = await (
          await lockPOST(jsonRequest("", "POST"), params)
        ).json()
        token = body.token
        expect(token).toMatch(/^\d+$/)
        expect(body.secondsLeft).toBeGreaterThan(0)

        expect(await ownState(adminId)).toBe("held")
        expect(await ownState(otherAdminId)).toBe("taken")
      } finally {
        auth.mockResolvedValue(admin({ memberId: adminId }))
        await lockDELETE(jsonRequest(`?token=${token}`, "DELETE"), params)
      }
      expect(await ownState(adminId)).toBe("expired")
    })
  })
})
