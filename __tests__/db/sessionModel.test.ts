/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("sessionModel", () => {
  let db: typeof import("@/db/db")
  let sessionModel: typeof import("@/db/models/sessionModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    sessionModel = await import("@/db/models/sessionModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  async function anyMemberId(): Promise<string> {
    const rows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 1`,
      []
    )
    return String(rows[0].member_id)
  }

  describe("createSession / getSessionByToken / deleteSession", () => {
    it("creates a session, looks it up by the raw token, then deletes it", async () => {
      const memberId = await anyMemberId()
      const token = await sessionModel.createSession(memberId)
      try {
        expect(token).toMatch(/^fp_[0-9a-f]{64}$/)

        const session = await sessionModel.getSessionByToken(token)
        expect(session).not.toBeNull()
        expect(session!.member_id).toBe(Number(memberId))
        expect(sessionModel.isSessionExpired(session!)).toBe(false)
        expect(sessionModel.sessionNeedsRefresh(session!)).toBe(false)

        const deleted = await sessionModel.deleteSession(token)
        expect(deleted).toBe(true)
        expect(await sessionModel.getSessionByToken(token)).toBeNull()

        const deletedAgain = await sessionModel.deleteSession(token)
        expect(deletedAgain).toBe(false)
      } finally {
        // deleteSession is a no-op (returns false) if already gone
        await sessionModel.deleteSession(token)
      }
    })

    it("returns null for a token that was never issued", async () => {
      expect(
        await sessionModel.getSessionByToken("fp_not-a-real-token")
      ).toBeNull()
    })
  })

  describe("refreshSession", () => {
    it("extends expires_at and updated_at for an existing session", async () => {
      const memberId = await anyMemberId()
      const token = await sessionModel.createSession(memberId)
      try {
        // backdate updated_at so the refresh is verifiably later; this member
        // has exactly this one session at this point in the test
        await db.runUpdateQuery(
          `UPDATE sessions SET updated_at = CURRENT_TIMESTAMP - interval '2 days' WHERE member_id = $1`,
          [memberId]
        )
        const before = await sessionModel.getSessionByToken(token)
        expect(sessionModel.sessionNeedsRefresh(before!)).toBe(true)

        const refreshed = await sessionModel.refreshSession(token)
        expect(refreshed).toBe(true)

        const after = await sessionModel.getSessionByToken(token)
        expect(new Date(after!.updated_at).getTime()).toBeGreaterThan(
          new Date(before!.updated_at).getTime()
        )
        expect(sessionModel.sessionNeedsRefresh(after!)).toBe(false)
      } finally {
        await sessionModel.deleteSession(token)
      }
    })

    it("returns false for an unknown token", async () => {
      expect(await sessionModel.refreshSession("fp_not-a-real-token")).toBe(
        false
      )
    })
  })

  describe("deleteAllSessionsForMember", () => {
    it("deletes every session for a member and reports the count", async () => {
      const memberId = await anyMemberId()
      // Other flows (e.g. an earlier `./dev e2e` run against this database)
      // can leave session rows behind for seeded members; clear them so the
      // exact-count assertion below only sees the two created here.
      await sessionModel.deleteAllSessionsForMember(memberId)
      const tokenA = await sessionModel.createSession(memberId)
      const tokenB = await sessionModel.createSession(memberId)

      const deletedCount =
        await sessionModel.deleteAllSessionsForMember(memberId)
      expect(deletedCount).toBe(2)
      expect(await sessionModel.getSessionByToken(tokenA)).toBeNull()
      expect(await sessionModel.getSessionByToken(tokenB)).toBeNull()
    })
  })

  describe("deleteExpiredSessions", () => {
    it("deletes only sessions whose expires_at is in the past", async () => {
      const memberId = await anyMemberId()
      // Create and backdate the to-be-expired session before creating the
      // live one, so the member has exactly one session (this one) when the
      // member_id-scoped UPDATE below runs — avoids any ambiguity about
      // which of two same-member rows it would touch.
      const expiredToken = await sessionModel.createSession(memberId)
      await db.runUpdateQuery(
        `UPDATE sessions SET expires_at = CURRENT_TIMESTAMP - interval '1 day'
          WHERE member_id = $1`,
        [memberId]
      )
      const liveToken = await sessionModel.createSession(memberId)
      try {
        const expiredSession =
          await sessionModel.getSessionByToken(expiredToken)
        expect(sessionModel.isSessionExpired(expiredSession!)).toBe(true)

        const deletedCount = await sessionModel.deleteExpiredSessions()
        expect(deletedCount).toBeGreaterThanOrEqual(1)
        expect(await sessionModel.getSessionByToken(expiredToken)).toBeNull()
        expect(await sessionModel.getSessionByToken(liveToken)).not.toBeNull()
      } finally {
        await sessionModel.deleteAllSessionsForMember(memberId)
      }
    })
  })
})
