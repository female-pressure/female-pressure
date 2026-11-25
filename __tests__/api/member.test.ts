/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { anonymous, member } from "./personas"
import type { AuthMock } from "./personas"
import {
  displayNameLockedMessage,
  profileLockedMessage,
} from "@/lib/validation/errorMessages"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// GET /api/member/random opens with Next's connection(), which needs a
// request store this direct handler call has none of. Everything else from
// next/server stays real, NextResponse included.
jest.mock("next/server", () => ({
  ...jest.requireActual<typeof import("next/server")>("next/server"),
  connection: jest.fn(() => Promise.resolve()),
}))

jest.mock("@/lib/auth-server", () => ({
  auth: jest.fn(),
}))

function discloseRequest(body: unknown) {
  return new Request("http://test.local/api/member/set-disclose-level", {
    method: "PUT",
    body: JSON.stringify(body),
  })
}

// A single top-level dbTests block sharing one beforeAll/afterAll: `@/db/db`
// is a singleton module within a test file, so a second `pool.end()` call
// from a sibling describe block's own afterAll throws "Called end on pool
// more than once".
dbTests("/api/member/* routes", () => {
  let db: typeof import("@/db/db")
  let memberModel: typeof import("@/db/models/memberModel")
  let randomGET: typeof import("@/app/api/member/random/route").GET
  let disclosePUT: typeof import("@/app/api/member/set-disclose-level/route").PUT
  let auth: AuthMock

  let target: { member_id: number; disclose_phone: string }
  let adminOnlyMember: { member_id: number }
  let lockAdminId: string

  beforeAll(async () => {
    db = await import("@/db/db")
    memberModel = await import("@/db/models/memberModel")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ GET: randomGET } = await import("@/app/api/member/random/route"))
    ;({ PUT: disclosePUT } =
      await import("@/app/api/member/set-disclose-level/route"))

    const targetRows = await db.runQuery<{
      member_id: number
      disclose_phone: string
    }>(
      `SELECT member_id, disclose_phone FROM members
        WHERE member_status = 'member' ORDER BY member_id LIMIT 1`,
      []
    )
    target = targetRows[0]

    const adminOnlyRows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members
        WHERE member_status = 'admin_only' ORDER BY member_id LIMIT 1`,
      []
    )
    adminOnlyMember = adminOnlyRows[0]

    const adminRows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members
        WHERE admin_status IS NOT NULL AND member_id != $1
     ORDER BY member_id LIMIT 1`,
      [target.member_id]
    )
    lockAdminId = String(adminRows[0].member_id)
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("GET /api/member/random", () => {
    it("returns a random seeded member", async () => {
      const response = await randomGET()
      expect(response.status).toBe(200)
      const body = await response.json()
      expect(body.randomMember).toHaveProperty("slug")
      expect(body.randomMember).toHaveProperty("display_name")
    })
  })

  describe("PUT /api/member/set-disclose-level", () => {
    it("rejects an anonymous request", async () => {
      auth.mockResolvedValue(anonymous)
      const response = await disclosePUT(
        discloseRequest({ name: "phone", value: "private" })
      )
      expect(response.status).toBe(401)
      await expect(response.json()).resolves.toEqual({ error: "unauthorized" })
    })

    // The route's `if (member.member_status === "admin_only") return 403(...)`
    // branch is coded but unreachable: `getMember()`'s SELECT list only
    // returns email/first_name/last_name/nickname/greeting_name — it never
    // selects member_status — so `member.member_status` is always
    // `undefined` and this comparison can never be true. Real observed
    // behavior for an admin_only account is a normal 200 success, which is
    // what this asserts (with the write reverted afterward).
    // this branch used to be dead, because getMember() did not select
    // member_status - it does now, so the refusal is reachable and nothing is
    // written
    it("blocks an admin_only account, leaving the stored level untouched", async () => {
      auth.mockResolvedValue(
        member({ memberId: String(adminOnlyMember.member_id) })
      )
      const before = await db.runQuery<{ disclose_phone: string }>(
        `SELECT disclose_phone FROM members WHERE member_id = $1`,
        [adminOnlyMember.member_id]
      )
      const original = before[0].disclose_phone
      const nextValue = original === "private" ? "members" : "private"

      const response = await disclosePUT(
        discloseRequest({ name: "phone", value: nextValue })
      )
      expect(response.status).toBe(403)
      await expect(response.json()).resolves.toEqual({
        success: false,
        error: "disclosure is not applicable for this account",
      })

      const after = await db.runQuery<{ disclose_phone: string }>(
        `SELECT disclose_phone FROM members WHERE member_id = $1`,
        [adminOnlyMember.member_id]
      )
      expect(after[0].disclose_phone).toBe(original)
    })

    it("rejects a validation failure (unknown field name)", async () => {
      auth.mockResolvedValue(member({ memberId: String(target.member_id) }))
      const response = await disclosePUT(
        discloseRequest({ name: "bogus", value: "private" })
      )
      expect(response.status).toBe(400)
      const body = await response.json()
      expect(body.success).toBe(false)
    })

    it("rejects the update while the record is locked by another admin", async () => {
      auth.mockResolvedValue(member({ memberId: String(target.member_id) }))
      try {
        await memberModel.lockMemberRecord(
          String(target.member_id),
          lockAdminId
        )
        const response = await disclosePUT(
          discloseRequest({ name: "phone", value: "private" })
        )
        expect(response.status).toBe(403)
        const body = await response.json()
        expect(body.success).toBe(false)
      } finally {
        const lock = await memberModel.ownLock(
          String(target.member_id),
          lockAdminId
        )
        await memberModel.unlockMemberRecord(
          String(target.member_id),
          lockAdminId,
          lock?.token ?? ""
        )
      }
    })

    it("updates the disclosure level on success", async () => {
      auth.mockResolvedValue(member({ memberId: String(target.member_id) }))
      const nextValue =
        target.disclose_phone === "private" ? "members" : "private"
      try {
        const response = await disclosePUT(
          discloseRequest({ name: "phone", value: nextValue })
        )
        expect(response.status).toBe(200)
        await expect(response.json()).resolves.toEqual({ success: true })

        const rows = await db.runQuery<{ disclose_phone: string }>(
          `SELECT disclose_phone FROM members WHERE member_id = $1`,
          [target.member_id]
        )
        expect(rows[0].disclose_phone).toBe(nextValue)
      } finally {
        await memberModel.updateMemberDiscloseLevel(
          String(target.member_id),
          "phone",
          target.disclose_phone as never
        )
      }
    })
  })

  describe("member settings while an admin holds the lock", () => {
    const id = () => String(target.member_id)

    const whileLocked = async (work: () => Promise<void>) => {
      auth.mockResolvedValue(member({ memberId: id() }))
      await memberModel.lockMemberRecord(id(), lockAdminId)
      try {
        await work()
      } finally {
        const lock = await memberModel.ownLock(id(), lockAdminId)
        await memberModel.unlockMemberRecord(
          id(),
          lockAdminId,
          lock?.token ?? ""
        )
      }
    }

    it("refuses a profile save and writes nothing", async () => {
      const { update } = await import("@/app/member/profile-settings/actions")
      const firstName = async () =>
        (
          await db.runQuery<{ first_name: string }>(
            `SELECT first_name FROM members WHERE member_id = $1`,
            [target.member_id]
          )
        )[0].first_name
      const before = await firstName()

      await whileLocked(async () => {
        const result = await update({
          firstName: "Locked Out",
        } as unknown as Parameters<typeof update>[0])
        expect(result).toEqual({ success: false, error: profileLockedMessage })
      })
      expect(await firstName()).toBe(before)
    })

    it("refuses a display name change and writes nothing", async () => {
      const { updateDisplayName } =
        await import("@/app/member/account-settings/actions")
      const displayName = async () =>
        (
          await db.runQuery<{ name: string }>(
            `SELECT name FROM names
              WHERE member_id = $1 AND name_type = 'display_name'`,
            [target.member_id]
          )
        )[0]?.name
      const before = await displayName()

      await whileLocked(async () => {
        const formData = new FormData()
        formData.set("displayName", "Locked Out Name")
        const result = await updateDisplayName(null, formData)
        expect(result).toEqual({ error: displayNameLockedMessage })
      })
      expect(await displayName()).toBe(before)
    })
  })
})
