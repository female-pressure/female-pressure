/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("admin models", () => {
  let db: typeof import("@/db/db")
  let adminInfoModel: typeof import("@/db/models/adminInfoModel")
  let adminMembersModel: typeof import("@/db/models/adminMembersModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    adminInfoModel = await import("@/db/models/adminInfoModel")
    adminMembersModel = await import("@/db/models/adminMembersModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("adminInfoModel.getAdminInfoMetrics", () => {
    it("assembles queue, member, geo, taxonomy, location and trend metrics", async () => {
      const [totalMembers, totalAdmins, deceased] = await Promise.all([
        db.runQuery<{ count: string }>(
          `SELECT COUNT(*) AS count FROM members WHERE member_status >= 'member'`
        ),
        db.runQuery<{ count: string }>(
          `SELECT COUNT(*) AS count FROM members WHERE admin_status IS NOT NULL`
        ),
        db.runQuery<{ count: string }>(
          `SELECT COUNT(*) AS count FROM members WHERE member_status = 'deceased_member'`
        ),
      ])

      const metrics = await adminInfoModel.getAdminInfoMetrics()
      // count(*) filter(...) comes back from pg as a bigint string
      expect(Number(metrics.totalMembers)).toBe(Number(totalMembers[0].count))
      expect(Number(metrics.totalAdmins)).toBe(Number(totalAdmins[0].count))
      expect(Number(metrics.deceasedMembers)).toBe(Number(deceased[0].count))
      expect(Number(metrics.countries)).toBeGreaterThan(0)
      expect(Number(metrics.cities)).toBeGreaterThan(0)
      expect(Array.isArray(metrics.topWorkFields)).toBe(true)
      expect(Array.isArray(metrics.topMusicGenres)).toBe(true)
      expect(Array.isArray(metrics.countriesWithMostMembers)).toBe(true)
      expect(Array.isArray(metrics.citiesWithMostMembers)).toBe(true)
      // 12 months / 7 days of trend counts, per the generate_series ranges
      expect(metrics.joinRequestsByMonth.length).toBe(12)
      expect(metrics.joinRequestsByDay.length).toBe(7)
      expect(metrics.deletedProfilesByMonth.length).toBe(12)
      expect(metrics.deletedProfilesByDay.length).toBe(7)
      expect(Array.isArray(metrics.trendSeries)).toBe(true)
      expect(metrics.trendSeries.length).toBeGreaterThan(0)
      expect(metrics.trendSeries[0]).toHaveProperty("created")
      expect(metrics.trendSeries[0]).toHaveProperty("deleted")
    })
  })

  describe("adminInfoModel.fetchAdmins", () => {
    it("returns every member with a non-null admin_status, ordered by display name", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM members m
           JOIN names n ON n.member_id = m.member_id AND n.name_type = 'display_name'
          WHERE m.admin_status IS NOT NULL`,
        []
      )
      const admins = await adminInfoModel.fetchAdmins()
      expect(admins.length).toBe(Number(rows[0].count))
      expect(admins.every((a) => a.admin_status !== null)).toBe(true)
      const names = admins.map((a) => a.display_name)
      // display_name is string | null in the model type; assert no admin is
      // actually nameless so the narrowed array below is the full list.
      expect(names.includes(null)).toBe(false)
      const textNames = names.filter((n): n is string => n !== null)
      const dbSorted = (
        await db.runQuery<{ name: string }>(
          `SELECT unnest($1::text[]) AS name ORDER BY name`,
          [textNames]
        )
      ).map((r) => r.name)
      expect(names).toEqual(dbSorted)
    })
  })

  describe("adminInfoModel.fetchDeceasedMembers", () => {
    it("returns every deceased member with their taxonomy", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM members WHERE member_status = 'deceased_member'`,
        []
      )
      const deceased = await adminInfoModel.fetchDeceasedMembers()
      expect(deceased.length).toBe(Number(rows[0].count))
      expect(deceased.length).toBeGreaterThan(0)
      expect(deceased[0]).toHaveProperty("year_deceased")
      expect(Array.isArray(deceased[0].workfields)).toBe(true)
    })
  })

  describe("adminMembersModel.fetchSingleMembers", () => {
    it("returns every member with locations and taxonomy, ordered by member_id descending", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM members`,
        []
      )
      const members = await adminMembersModel.fetchSingleMembers()
      expect(members.length).toBe(Number(rows[0].count))
      const ids = members.map((m) => m.member_id)
      expect(ids).toEqual([...ids].sort((a, b) => b - a))
      const withLocation = members.find((m) => m.locations.length > 0)
      expect(withLocation).toBeDefined()
      expect(Array.isArray(withLocation!.location_geo_ids)).toBe(true)
    })

    it("surfaces locked_by for a member currently locked by an admin", async () => {
      const adminRows = await db.runQuery<{
        member_id: number
        name: string
      }>(
        `SELECT m.member_id, n.name FROM members m
           JOIN names n ON n.member_id = m.member_id AND n.name_type = 'display_name'
          WHERE m.admin_status IS NOT NULL LIMIT 1`,
        []
      )
      const targetRows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status >= 'member' AND member_id != $1 ORDER BY member_id LIMIT 1`,
        [adminRows[0].member_id]
      )
      const { member_id: adminId, name: adminName } = adminRows[0]
      const targetId = targetRows[0].member_id
      try {
        // Mirrors memberModel.lockMemberRecord: only admin_id is set directly
        // — the update_members trigger derives locked_until from it (and
        // rejects a combined admin_id + locked_until update outright for a
        // gdpr_consent = false member).
        await db.runUpdateQuery(
          `UPDATE members SET admin_id = $2 WHERE member_id = $1`,
          [targetId, adminId]
        )
        const members = await adminMembersModel.fetchSingleMembers()
        const locked = members.find((m) => m.member_id === targetId)
        expect(locked?.locked_by).toBe(adminName)
      } finally {
        await db.runUpdateQuery(
          `UPDATE members SET admin_id = NULL WHERE member_id = $1`,
          [targetId]
        )
      }
    })
  })

  describe("adminMembersModel.getMemberStatuses", () => {
    it("returns the full member_status and admin_status enum ranges", async () => {
      const statuses = await adminMembersModel.getMemberStatuses()
      expect(statuses.member).toEqual([
        "applicant",
        "approved",
        "admin_only",
        "member",
        "deceased_member",
      ])
      expect(statuses.admin).toEqual(["approval", "admin", "superadmin"])
    })
  })
})
