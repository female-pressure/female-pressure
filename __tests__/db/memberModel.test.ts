/**
 * @jest-environment node
 */
import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  afterEach,
} from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
import type { Role } from "@/interfaces/Role"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("memberModel", () => {
  let db: typeof import("@/db/db")
  let memberModel: typeof import("@/db/models/memberModel")
  let memberApplicationModel: typeof import("@/db/models/memberApplicationModel")
  let authModel: typeof import("@/db/models/authModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    memberModel = await import("@/db/models/memberModel")
    memberApplicationModel = await import("@/db/models/memberApplicationModel")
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

  async function anyAdminId(excludeId?: string): Promise<string> {
    const rows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members
        WHERE admin_status IS NOT NULL AND member_id != COALESCE($1::integer, -1)
     ORDER BY member_id LIMIT 1`,
      [excludeId ?? null]
    )
    return String(rows[0].member_id)
  }

  // Creates a fresh applicant, verifies their email, approves them, then runs
  // setupMemberProfile to land it at member_status = 'member'. Exercises the
  // real production chain rather than hand-crafted SQL against the members
  // table, so the update_members trigger's invariants are respected.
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
    let complete = false
    try {
      await authModel.redeemVerifyEmailHash(linkFor(secret, memberId))
      const approved = await memberApplicationModel.approveMemberApplication(
        String(memberId),
        createLinkToken(String(memberId)).hash
      )
      if (!approved) {
        throw new Error("fixture: failed to approve applicant")
      }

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
        throw new Error(
          `fixture: setupMemberProfile failed: ${result.error.map((e) => e.message).join(", ")}`
        )
      }
      complete = true
      return String(memberId)
    } finally {
      if (!complete) {
        await memberModel.deleteMember(String(memberId))
      }
    }
  }

  // Creates an invited (admin-only-to-be) applicant and verifies their email.
  // The update_members trigger auto-advances an invited applicant straight to
  // member_status = 'approved' on email verification (see
  // db-source/f_update_members.sql), which is the state setupAdminOnlyProfile
  // requires.
  async function createApprovedInvite(): Promise<string> {
    const suffix = uniqueSuffix()
    const adminId = await anyAdminId()
    const secret = newLinkSecret()
    const memberId = await memberApplicationModel.createAdminOnlyInvite(
      {
        email: `invite-${suffix}@example.test`,
        firstName: "Invite",
        lastName: "Admin",
        adminStatus: "approval",
      },
      adminId,
      secret.hash
    )
    if (!memberId) {
      throw new Error("fixture: failed to create invite")
    }
    try {
      await authModel.redeemVerifyEmailHash(linkFor(secret, memberId))
      return memberId
    } catch (error) {
      await memberModel.deleteMember(memberId)
      throw error
    }
  }

  async function cleanupMember(memberId: string) {
    if (memberId) {
      await memberModel.deleteMember(memberId)
    }
  }

  describe("fetchMemberById", () => {
    it("returns the full profile for a seeded member with a location", async () => {
      const rows = await db.runQuery<{ member_id: number; slug: string }>(
        `SELECT m.member_id, m.slug
           FROM members m
           JOIN geo_conn g USING (member_id)
          WHERE m.member_status > 'approved' AND m.slug IS NOT NULL
       ORDER BY m.member_id LIMIT 1`,
        []
      )
      const { member_id, slug } = rows[0]
      const member = await memberModel.fetchMemberById(String(member_id))
      expect(member.memberId).toBe(member_id)
      expect(member.slug).toBe(slug)
      expect(Array.isArray(member.locations)).toBe(true)
      expect(member.locations!.length).toBeGreaterThan(0)
      expect(member.disclose).toHaveProperty("email")
    })

    it("rejects for a member at or below 'approved' status", async () => {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status = 'applicant' ORDER BY member_id LIMIT 1`,
        []
      )
      await expect(
        memberModel.fetchMemberById(String(rows[0].member_id))
      ).rejects.toThrow("member not found")
    })
  })

  describe("fetchAdminMemberById", () => {
    it("returns a row for an approved (pre-account) member via left joins", async () => {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status = 'approved' ORDER BY member_id LIMIT 1`,
        []
      )
      const member = await memberModel.fetchAdminMemberById(
        String(rows[0].member_id)
      )
      expect(member.memberStatus).toBe("approved")
      expect(Array.isArray(member.locations)).toBe(true)
    })

    it("marks a member_since at midnight Vienna time as an estimate", async () => {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members
          WHERE (member_since AT TIME ZONE 'Europe/Vienna')::time = '00:00'
       ORDER BY member_id LIMIT 1`,
        []
      )
      const member = await memberModel.fetchAdminMemberById(
        String(rows[0].member_id)
      )
      expect(member.memberSince).toMatch(/^\d{4}-\d{2}-\d{2} \[estimate\]$/)
    })

    it("rejects for an unknown member id", async () => {
      await expect(
        memberModel.fetchAdminMemberById("999999999")
      ).rejects.toThrow("member not found")
    })
  })

  describe("getMember", () => {
    it("returns greeting fields for a seeded member above 'approved'", async () => {
      const rows = await db.runQuery<{ member_id: number; email: string }>(
        `SELECT member_id, email FROM members
          WHERE member_status > 'approved' ORDER BY member_id LIMIT 1`,
        []
      )
      const member = await memberModel.getMember(String(rows[0].member_id))
      expect(member.email).toBe(rows[0].email)
    })

    it("throws for a member at 'approved' status", async () => {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status = 'approved' ORDER BY member_id LIMIT 1`,
        []
      )
      await expect(
        memberModel.getMember(String(rows[0].member_id))
      ).rejects.toThrow("member not found")
    })
  })

  describe("getMemberStatus", () => {
    it("returns the member_status for a seeded member", async () => {
      const rows = await db.runQuery<{
        member_id: number
        member_status: string
      }>(
        `SELECT member_id, member_status FROM members ORDER BY member_id LIMIT 1`,
        []
      )
      const status = await memberModel.getMemberStatus(
        String(rows[0].member_id)
      )
      expect(status).toBe(rows[0].member_status)
    })

    it("returns null for an unknown member id", async () => {
      expect(await memberModel.getMemberStatus("999999999")).toBeNull()
    })
  })

  describe("getMemberProfileData", () => {
    it("hides 'members'-level fields and shows 'public'-level ones in public mode", async () => {
      const rows = await db.runQuery<{ member_id: number; slug: string }>(
        `SELECT member_id, slug FROM members
          WHERE member_status >= 'member'
            AND disclose_pronouns = 'public'
            AND disclose_first_name != 'public'
       ORDER BY member_id LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const { slug } = rows[0]
      const data = await memberModel.getMemberProfileData(slug, "public", "")
      expect(data).not.toBeNull()
      expect(data!.slug).toBe(slug)
      expect(data!.pronouns).not.toBeNull()
      expect(data!.first_name).toBeNull()
      expect(data!.is_bookmarked).toBeNull()
    })

    it("reveals private fields and bookmark state in self mode", async () => {
      const rows = await db.runQuery<{ member_id: number; slug: string }>(
        `SELECT member_id, slug FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 1`,
        []
      )
      const { member_id, slug } = rows[0]
      const data = await memberModel.getMemberProfileData(
        slug,
        "self",
        String(member_id)
      )
      expect(data).not.toBeNull()
      expect(data!.is_bookmarked).toBe(false)
    })

    it("reveals private fields to every admin level, not to members", async () => {
      const rows = await db.runQuery<{ slug: string }>(
        `SELECT slug FROM members
          WHERE member_status >= 'member'
            AND disclose_first_name = 'private'
            AND first_name IS NOT NULL
       ORDER BY member_id LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const { slug } = rows[0]
      const firstName = async (role: Role) =>
        (await memberModel.getMemberProfileData(slug, "member", "", role))!
          .first_name
      for (const role of ["approval", "admin", "superadmin"] as const) {
        expect(await firstName(role)).not.toBeNull()
      }
      expect(await firstName("member")).toBeNull()
    })

    it("returns null for an unknown slug", async () => {
      expect(
        await memberModel.getMemberProfileData("no-such-slug", "public", "")
      ).toBeNull()
    })
  })

  describe("getSitemapData", () => {
    it("returns display names and slugs for every member", async () => {
      const data = await memberModel.getSitemapData()
      expect(data.length).toBeGreaterThan(0)
      expect(data[0]).toHaveProperty("slug")
      expect(data[0]).toHaveProperty("name")
    })
  })

  describe("addBookmark / removeBookmark / fetchBookmarkedMembers", () => {
    it("bookmarks, lists and un-bookmarks a member", async () => {
      const rows = await db.runQuery<{ member_id: number; slug: string }>(
        `SELECT member_id, slug FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 2`,
        []
      )
      expect(rows.length).toBe(2)
      const [bookmarker, bookmarked] = rows
      try {
        await memberModel.addBookmark(
          String(bookmarker.member_id),
          bookmarked.slug
        )
        const bookmarkedList = await memberModel.fetchBookmarkedMembers(
          String(bookmarker.member_id)
        )
        expect(bookmarkedList.some((m) => m.slug === bookmarked.slug)).toBe(
          true
        )

        // idempotent: bookmarking the same member twice does not error
        await memberModel.addBookmark(
          String(bookmarker.member_id),
          bookmarked.slug
        )
      } finally {
        await memberModel.removeBookmark(
          String(bookmarker.member_id),
          bookmarked.slug
        )
      }
      const afterRemoval = await memberModel.fetchBookmarkedMembers(
        String(bookmarker.member_id)
      )
      expect(afterRemoval.some((m) => m.slug === bookmarked.slug)).toBe(false)
    })
  })

  describe("write paths on a freshly created member", () => {
    let memberId = ""

    afterEach(async () => {
      await cleanupMember(memberId)
      memberId = ""
    })

    it("setupMemberProfile advances an approved applicant to 'member'", async () => {
      memberId = await createFullMember()
      const member = await memberModel.fetchMemberById(memberId)
      expect(member.memberStatus).toBe("member")
      expect(member.displayName).toContain("Test Member")
    })

    it("updateMemberProfile updates profile fields", async () => {
      memberId = await createFullMember()
      const geoId = await anyGeoId()
      const workfield = await anyWorkfieldName()
      const result = await memberModel.updateMemberProfile(memberId, {
        firstName: "Updated",
        lastName: "Name",
        nickname: null,
        pronouns: null,
        blurb: null,
        aliases: null,
        affiliations: null,
        bands: null,
        locations: [{ geoId: geoId, name: "testcity" }],
        workfields: [workfield],
        genres: null,
        booking: null,
        links: [{ url: "https://example.test/updated", service: null }],
        phone: null,
        disclose: {
          email: "members",
          firstName: "members",
          lastName: "members",
          nickname: "members",
          phone: "members",
          pronouns: "members",
          blurb: "members",
        },
      })
      expect(result.isOk()).toBe(true)
      if (result.isOk()) {
        expect(result.value.firstName).toBe("Updated")
      }
    })

    it("updateMemberProfile reports MemberNotFoundError for a deleted member", async () => {
      memberId = await createFullMember()
      await memberModel.deleteMember(memberId)
      const geoId = await anyGeoId()
      const workfield = await anyWorkfieldName()
      const result = await memberModel.updateMemberProfile(memberId, {
        firstName: "Updated",
        lastName: "Name",
        nickname: null,
        pronouns: null,
        blurb: null,
        aliases: null,
        affiliations: null,
        bands: null,
        locations: [{ geoId: geoId, name: "testcity" }],
        workfields: [workfield],
        genres: null,
        booking: null,
        links: [],
        phone: null,
        disclose: {
          email: "members",
          firstName: "members",
          lastName: "members",
          nickname: "members",
          phone: "members",
          pronouns: "members",
          blurb: "members",
        },
      })
      expect(result.isErr()).toBe(true)
      memberId = "" // already deleted
    })

    it("consentToGdpr flips gdpr_consent to true", async () => {
      memberId = await createFullMember()
      const rowCount = await memberModel.consentToGdpr(memberId)
      expect(rowCount).toBe(1)
      const rows = await db.runQuery<{ gdpr_consent: boolean }>(
        `SELECT gdpr_consent FROM members WHERE member_id = $1`,
        [memberId]
      )
      expect(rows[0].gdpr_consent).toBe(true)
    })

    it("updateMemberDiscloseLevel updates a single disclose column", async () => {
      memberId = await createFullMember()
      await memberModel.updateMemberDiscloseLevel(memberId, "phone", "private")
      const rows = await db.runQuery<{ disclose_phone: string }>(
        `SELECT disclose_phone FROM members WHERE member_id = $1`,
        [memberId]
      )
      expect(rows[0].disclose_phone).toBe("private")
    })

    it("locks and unlocks a member record", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      expect(await memberModel.isMemberRecordLocked(memberId, adminId)).toBe(
        false
      )

      const locked = await memberModel.lockMemberRecord(memberId, adminId)
      expect(locked).toBe(1)
      expect(await memberModel.isRecordLockedByAdmin(memberId)).toBe(true)

      const otherAdminId = await anyAdminId(adminId)
      expect(
        await memberModel.isMemberRecordLocked(memberId, otherAdminId)
      ).toBe(true)

      const lock = await memberModel.ownLock(memberId, adminId)
      await memberModel.unlockMemberRecord(memberId, adminId, lock?.token ?? "")
      expect(await memberModel.isRecordLockedByAdmin(memberId)).toBe(false)
    })

    it("keeps the lock when unlocking with another token", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      await memberModel.lockMemberRecord(memberId, adminId)
      const lock = await memberModel.ownLock(memberId, adminId)
      const staleToken = String(BigInt(lock?.token ?? "0") - BigInt(1))

      expect(
        await memberModel.unlockMemberRecord(memberId, adminId, staleToken)
      ).toBe(0)
      expect(await memberModel.isRecordLockedByAdmin(memberId)).toBe(true)
    })

    // locked_until is set by the update_members trigger only; replica mode
    // skips it (the test database's role is a superuser)
    const expireLock = (id: string) =>
      db.withTransaction(async (client) => {
        await client.query("SET LOCAL session_replication_role = replica")
        await client.query(
          `UPDATE members SET locked_until = now() - interval '1 minute'
            WHERE member_id = $1`,
          [id]
        )
      })

    const tokenOf = async (id: string, adminId: string) =>
      (await memberModel.ownLock(id, adminId))?.token ?? ""

    it("renews her own active lock with a new token", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      expect(await memberModel.lockMemberRecord(memberId, adminId)).toBe(1)
      const first = await tokenOf(memberId, adminId)
      expect(await memberModel.lockMemberRecord(memberId, adminId)).toBe(1)
      const second = await tokenOf(memberId, adminId)

      expect(second).not.toBe(first)
      expect(await memberModel.memberLockState(memberId, adminId)).toBe("held")
    })

    it("refuses another admin's active lock", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      const otherAdminId = await anyAdminId(adminId)
      await memberModel.lockMemberRecord(memberId, adminId)

      expect(await memberModel.lockMemberRecord(memberId, otherAdminId)).toBe(0)
      expect(await memberModel.memberLockState(memberId, otherAdminId)).toBe(
        "taken"
      )
      expect(await memberModel.memberLockState(memberId, adminId)).toBe("held")
    })

    it("takes over another admin's expired lock", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      const otherAdminId = await anyAdminId(adminId)
      await memberModel.lockMemberRecord(memberId, adminId)
      await expireLock(memberId)
      expect(await memberModel.memberLockState(memberId, adminId)).toBe(
        "expired"
      )

      expect(await memberModel.lockMemberRecord(memberId, otherAdminId)).toBe(1)
      expect(await memberModel.memberLockState(memberId, otherAdminId)).toBe(
        "held"
      )
      expect(await memberModel.memberLockState(memberId, adminId)).toBe("taken")
    })

    it("keeps another admin's lock when unlocking with her token", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      const otherAdminId = await anyAdminId(adminId)
      await memberModel.lockMemberRecord(memberId, adminId)
      const token = await tokenOf(memberId, adminId)

      expect(
        await memberModel.unlockMemberRecord(memberId, otherAdminId, token)
      ).toBe(0)
      expect(await memberModel.memberLockState(memberId, adminId)).toBe("held")
    })

    it("clears admin_id and locked_until on release", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      await memberModel.lockMemberRecord(memberId, adminId)
      const token = await tokenOf(memberId, adminId)

      expect(
        await memberModel.unlockMemberRecord(memberId, adminId, token)
      ).toBe(1)
      const rows = await db.runQuery<{
        admin_id: number | null
        locked_until: Date | null
      }>(`SELECT admin_id, locked_until FROM members WHERE member_id = $1`, [
        memberId,
      ])
      expect(rows[0]).toEqual({ admin_id: null, locked_until: null })
      expect(await memberModel.memberLockState(memberId, adminId)).toBe(
        "expired"
      )
    })

    it("releases only the newer lock after a reload", async () => {
      memberId = await createFullMember()
      const adminId = await anyAdminId()
      await memberModel.lockMemberRecord(memberId, adminId)
      const before = await tokenOf(memberId, adminId)
      await memberModel.lockMemberRecord(memberId, adminId)
      const after = await tokenOf(memberId, adminId)

      expect(
        await memberModel.unlockMemberRecord(memberId, adminId, before)
      ).toBe(0)
      expect(await memberModel.memberLockState(memberId, adminId)).toBe("held")
      expect(
        await memberModel.unlockMemberRecord(memberId, adminId, after)
      ).toBe(1)
    })

    it("reports no lock state for a member that does not exist", async () => {
      const adminId = await anyAdminId()
      expect(await memberModel.memberLockState("999999999", adminId)).toBeNull()
    })

    it("subscribes to the mailing list and reports a recent request", async () => {
      memberId = await createFullMember()
      expect(await memberModel.hasRecentMailingListRequest(memberId)).toBe(
        false
      )
      await memberModel.setSubscribeToMailinglist(memberId)
      expect(await memberModel.hasRecentMailingListRequest(memberId)).toBe(true)
    })

    it("updateMember updates arbitrary allowed columns", async () => {
      memberId = await createFullMember()
      const rowCount = await memberModel.updateMember(memberId, {
        comment: "test comment",
      })
      expect(rowCount).toBe(1)
      const rows = await db.runQuery<{ comment: string }>(
        `SELECT comment FROM members WHERE member_id = $1`,
        [memberId]
      )
      expect(rows[0].comment).toBe("test comment")
    })

    it("deleteMember removes the row", async () => {
      memberId = await createFullMember()
      const rowCount = await memberModel.deleteMember(memberId)
      expect(rowCount).toBe(1)
      await expect(memberModel.fetchMemberById(memberId)).rejects.toThrow()
      memberId = "" // already deleted, nothing left for afterEach to clean up
    })
  })

  describe("setupAdminOnlyProfile", () => {
    it("advances an invited applicant to 'admin_only' status", async () => {
      const memberId = await createApprovedInvite()
      try {
        const geoId = await anyGeoId()
        const workfield = await anyWorkfieldName()
        const result = await memberModel.setupAdminOnlyProfile(memberId, {
          firstName: "Invited",
          lastName: "Admin",
          displayName: `Invited Admin ${uniqueSuffix()}`,
          nickname: null,
          locations: [{ geoId: geoId, name: "testcity" }],
          workfields: [workfield],
          website: "",
          password: "Sup3rSecret!1",
          gdprConsent: true,
        })
        expect(result.isOk()).toBe(true)
        if (result.isOk()) {
          expect(result.value.memberStatus).toBe("admin_only")
        }
      } finally {
        await cleanupMember(memberId)
      }
    })
  })

  describe("updateMemberDiscloseLevelAsAdmin", () => {
    it("updates disclose level for a legacy (gdpr_consent = false) member via the bypass path", async () => {
      const rows = await db.runQuery<{
        member_id: number
        disclose_phone: string
      }>(
        `SELECT member_id, disclose_phone FROM members
          WHERE gdpr_consent = false AND member_status >= 'member'
       ORDER BY member_id LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const { member_id, disclose_phone: original } = rows[0]
      const next = original === "private" ? "members" : "private"
      try {
        await memberModel.updateMemberDiscloseLevelAsAdmin(
          String(member_id),
          "phone",
          next as never
        )
        const after = await db.runQuery<{ disclose_phone: string }>(
          `SELECT disclose_phone FROM members WHERE member_id = $1`,
          [member_id]
        )
        expect(after[0].disclose_phone).toBe(next)

        // gdpr_consent must never be observably changed by the bypass
        const consent = await db.runQuery<{ gdpr_consent: boolean }>(
          `SELECT gdpr_consent FROM members WHERE member_id = $1`,
          [member_id]
        )
        expect(consent[0].gdpr_consent).toBe(false)
      } finally {
        await memberModel.updateMemberDiscloseLevelAsAdmin(
          String(member_id),
          "phone",
          original as never
        )
      }
    })
  })
})
