/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("nameModel", () => {
  let db: typeof import("@/db/db")
  let nameModel: typeof import("@/db/models/nameModel")
  let memberApplicationModel: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let authModel: typeof import("@/db/models/authModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    nameModel = await import("@/db/models/nameModel")
    memberApplicationModel = await import("@/db/models/memberApplicationModel")
    memberModel = await import("@/db/models/memberModel")
    authModel = await import("@/db/models/authModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  async function anyWorkfieldName(): Promise<string> {
    const rows = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
     ORDER BY name LIMIT 1`,
      []
    )
    return rows[0].name
  }

  async function anyGeoId(): Promise<string> {
    const rows = await db.runQuery<{ geo_id: number }>(
      `SELECT geo_id FROM geo.geo_v ORDER BY geo_id LIMIT 1`,
      []
    )
    return String(rows[0].geo_id)
  }

  // Same fixture chain as memberModel.test.ts: build a full 'member' status
  // account through the real production flow so triggers/constraints apply.
  async function createFullMember(): Promise<string> {
    const suffix = uniqueSuffix()
    const workfield = await anyWorkfieldName()
    const geoId = await anyGeoId()
    const secret = newLinkSecret()
    const created = await memberApplicationModel.createMemberApplication(
      {
        email: `applicant-${suffix}@example.test`,
        firstName: "Test",
        lastName: "Applicant",
        artistName: "",
        website: `https://example.test/${suffix}`,
        workfields: [workfield],
        joinMotive: "",
        genderQuestion: "yes",
        genderDetail: "",
        mailingList: false,
        gdprConsent: true,
      },
      secret.hash
    )
    if (created.isErr()) {
      throw new Error(
        `fixture: failed to create applicant: ${created.error
          .map((e) => e.message)
          .join("; ")}`
      )
    }
    const memberId = created.value
    // From this point on the applicant row exists in the DB — if any later
    // step in the chain throws, clean it up before propagating the error, so
    // a fixture failure doesn't strand a row for the FK-validation check.
    try {
      await authModel.redeemVerifyEmailHash(linkFor(secret, memberId))
      await memberApplicationModel.approveMemberApplication(
        String(memberId),
        createLinkToken(String(memberId)).hash
      )
      const result = await memberModel.setupMemberProfile(String(memberId), {
        firstName: "Test",
        lastName: "Member",
        nickname: null,
        displayName: `Test Member ${suffix}`,
        password: "Sup3rSecret!1",
        locations: [{ geoId: geoId, name: "testcity" }],
        workfields: [workfield],
        genres: null,
        disclose: {
          email: "members",
          firstName: "members",
          lastName: "members",
          nickname: "members",
        },
      })
      if (result.isErr()) {
        throw new Error("fixture: setupMemberProfile failed")
      }
      return String(memberId)
    } catch (error) {
      await memberModel.deleteMember(String(memberId))
      throw error
    }
  }

  describe("getSlugPreview", () => {
    it("computes a well-formed, non-colliding slug for a brand new display name", async () => {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 1`,
        []
      )
      const suffix = uniqueSuffix()
      const name = `Totally Unique Preview Name ${suffix}`
      const [slug, , slugCnt] = await nameModel.getSlugPreview(
        String(rows[0].member_id),
        name
      )
      // matches the members.slug_raw_check constraint pattern
      expect(slug).toMatch(/^[a-z0-9](-?[a-z0-9]+)*$/)
      expect(slugCnt).toBeNull()
    })
  })

  describe("memberExists", () => {
    it("is true for a seeded member and false for an unknown id", async () => {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members ORDER BY member_id LIMIT 1`,
        []
      )
      expect(await nameModel.memberExists(String(rows[0].member_id))).toBe(true)
      expect(await nameModel.memberExists("999999999")).toBe(false)
    })
  })

  describe("setDisplayName", () => {
    it("sets a new display name and slug for a freshly created member", async () => {
      const memberId = await createFullMember()
      try {
        // setupMemberProfile just historized this member's slug moments ago,
        // and slug changes are rate-limited (max_catalog: names/slug_update,
        // 6 months) — backdate that history row so this rename isn't blocked.
        await db.runUpdateQuery(
          `UPDATE hist_attributes
              SET created = CURRENT_TIMESTAMP - interval '7 months'
            WHERE member_id = $1 AND attribute = 'slug'`,
          [memberId]
        )
        const suffix = uniqueSuffix()
        const newName = `Renamed Artist ${suffix}`
        const result = await nameModel.setDisplayName(memberId, newName)
        expect(result.isOk()).toBe(true)
        if (result.isOk()) {
          expect(result.value.displayName).toBe(newName)
        }
        const rows = await db.runQuery<{ name: string }>(
          `SELECT name FROM names WHERE member_id = $1 AND name_type = 'display_name'`,
          [memberId]
        )
        expect(rows[0].name).toBe(newName)
      } finally {
        await memberModel.deleteMember(memberId)
      }
    })

    it("errs with MemberNotFoundError for an unknown member", async () => {
      const result = await nameModel.setDisplayName("999999999", "Nobody")
      expect(result.isErr()).toBe(true)
      if (result.isErr()) {
        expect(result.error.message).toBe("member not found")
      }
    })

    it("errs with BlockedUntilError when the slug was changed too recently", async () => {
      // setupMemberProfile just historized this member's slug: rename again
      // right away, with no backdating this time, so the 6-month
      // (max_catalog: names/slug_update) rate limit is still in effect.
      const memberId = await createFullMember()
      try {
        const result = await nameModel.setDisplayName(
          memberId,
          `Blocked Rename ${uniqueSuffix()}`
        )
        expect(result.isErr()).toBe(true)
        if (result.isErr()) {
          expect(result.error).toBeInstanceOf(nameModel.BlockedUntilError)
          expect(result.error.message).toContain("can't be changed until")
        }
      } finally {
        await memberModel.deleteMember(memberId)
      }
    })
  })
})
