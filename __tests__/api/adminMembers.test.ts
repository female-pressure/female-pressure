/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
import { admin, anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// the actions call requireSuperadminSession inside auth-server, where a mocked
// auth would not reach it; this is the same check against the mock
jest.mock("@/lib/auth-server", () => {
  const { notLoggedInProblem } =
    jest.requireActual<typeof import("@/lib/sessionEnded")>(
      "@/lib/sessionEnded"
    )
  const auth = jest.fn()
  const requireSuperadminSession = async () => {
    const session = (await auth()) as { user?: { role?: string } } | null
    if (!session?.user) {
      return { problem: notLoggedInProblem, session: null }
    }
    if (session.user.role !== "superadmin") {
      return { problem: "not authorized", session: null }
    }
    return { problem: null, session }
  }
  return {
    auth,
    requireSuperadminSession,
    requireSuperadmin: async () => (await requireSuperadminSession()).problem,
  }
})

dbTests("admin members: the superadmin's writes", () => {
  let db: typeof import("@/db/db")
  let memberModel: typeof import("@/db/models/memberModel")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let authModel: typeof import("@/db/models/authModel")
  let profileActions: typeof import("@/app/admin/admin-members/adminProfileActions")
  let accountActions: typeof import("@/app/admin/admin-members/adminAccountActions")
  let auth: AuthMock

  // the acting superadmin, a second one, a member with consent, a legacy one
  let superadminId: string
  let otherSuperadminId: string
  let memberId: string
  let legacyId: string

  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

  beforeAll(async () => {
    db = await import("@/db/db")
    memberModel = await import("@/db/models/memberModel")
    applications = await import("@/db/models/memberApplicationModel")
    authModel = await import("@/db/models/authModel")
    profileActions =
      await import("@/app/admin/admin-members/adminProfileActions")
    accountActions =
      await import("@/app/admin/admin-members/adminAccountActions")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })

    const superadmins = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members WHERE admin_status = 'superadmin'
        ORDER BY member_id LIMIT 2`
    )
    superadminId = String(superadmins[0].member_id)
    otherSuperadminId = String(superadmins[1].member_id)
    ;[{ member_id: memberId }] = await db.runQuery<{ member_id: string }>(
      `SELECT member_id::text FROM members WHERE email = 'pronouns@example.test'`
    )
    // the last legacy member, away from the first members other files use
    ;[{ member_id: legacyId }] = await db.runQuery<{ member_id: string }>(
      `SELECT member_id::text FROM members
        WHERE NOT gdpr_consent AND invited IS NULL AND old_login IS NOT NULL
          AND member_status = 'member' AND admin_status IS NULL
        ORDER BY member_id DESC LIMIT 1`
    )
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  const asSuperadmin = (id = superadminId) =>
    auth.mockResolvedValue(admin({ memberId: id, role: "superadmin" }))

  // the panel holds the lock while an admin edits; released afterwards
  async function withLock<T>(id: string, work: () => Promise<T>) {
    await memberModel.lockMemberRecord(id, superadminId)
    try {
      return await work()
    } finally {
      const lock = await memberModel.ownLock(id, superadminId)
      if (lock) {
        await memberModel.unlockMemberRecord(id, superadminId, lock.token)
      }
    }
  }

  const consentOf = async (id: string) =>
    (
      await db.runQuery<{ gdpr_consent: boolean }>(
        `SELECT gdpr_consent FROM members WHERE member_id = $1`,
        [id]
      )
    )[0].gdpr_consent

  const displayNameOf = async (id: string) =>
    (
      await db.runQuery<{ name: string }>(
        `SELECT name FROM names WHERE member_id = $1 AND name_type = 'display_name'`,
        [id]
      )
    )[0]?.name

  // a member created through the app's own chain, for delete and log out
  async function createMember(): Promise<string> {
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND cardinality(path) > 1
        ORDER BY name LIMIT 1`
    )
    const [{ geo_id: geoId }] = await db.runQuery<{ geo_id: number }>(
      `SELECT geo_id FROM geo.geo_v ORDER BY geo_id LIMIT 1`
    )
    const unique = `${suffix}-${Math.random().toString(36).slice(2, 6)}`
    const linkSecret = newLinkSecret()
    const created = await applications.createMemberApplication(
      {
        email: `admin-test-${unique}@example.test`,
        firstName: "Admin",
        lastName: "Target",
        artistName: "",
        website: `https://example.test/${unique}`,
        workfields: [workfield],
        joinMotive: "",
        genderQuestion: "yes",
        genderDetail: "",
        mailingList: false,
        gdprConsent: true,
      },
      linkSecret.hash
    )
    if (created.isErr()) {
      throw new Error("fixture: application failed")
    }
    const id = String(created.value)
    await authModel.redeemVerifyEmailHash(linkFor(linkSecret, id))
    await applications.approveMemberApplication(id, createLinkToken(id).hash)
    const result = await memberModel.setupMemberProfile(id, {
      firstName: "Admin",
      lastName: "Target",
      nickname: null,
      displayName: `Admin Target ${unique}`,
      password: "Sup3rSecret!1",
      locations: [{ geoId: String(geoId), name: "testcity" }],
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
      throw new Error("fixture: account setup failed")
    }
    return id
  }

  describe("the legacy consent bypass", () => {
    it("saves a legacy member's profile, and her consent stays false", async () => {
      asSuperadmin()
      const before = await memberModel.fetchAdminMemberById(legacyId)
      const [{ name: otherWorkfield }] = await db.runQuery<{ name: string }>(
        `SELECT name FROM fieldsgenres_v
          WHERE path[1] = 'work field' AND cardinality(path) > 1
            AND NOT name = ANY($1::text[])
          ORDER BY name LIMIT 1`,
        [before.workfields ?? []]
      )
      const newLink = `https://example.test/legacy-${suffix}`

      const result = await withLock(legacyId, () =>
        profileActions.updateMemberProfileAsAdmin(
          legacyId,
          {
            ...before,
            firstName: "Legacy Edited",
            workfields: [otherWorkfield],
            links: [...(before.links ?? []), { url: newLink, service: null }],
          },
          ""
        )
      )
      expect(result).toMatchObject({ success: true })

      const after = await memberModel.fetchAdminMemberById(legacyId)
      expect(after.firstName).toBe("Legacy Edited")
      expect(after.workfields).toEqual([otherWorkfield])
      expect(after.links?.map((l: { url: string }) => l.url)).toContain(newLink)
      expect(await consentOf(legacyId)).toBe(false)
    })

    it("saves her display name, comment and admin status the same way", async () => {
      asSuperadmin()
      await db.runQuery(
        `DELETE FROM hist_attributes WHERE member_id = $1 AND attribute = 'slug'`,
        [legacyId]
      )
      await withLock(legacyId, async () => {
        expect(
          await accountActions.updateDisplayNameAsAdmin(
            legacyId,
            `Legacy Renamed ${suffix}`
          )
        ).toMatchObject({ success: true })
        expect(
          await accountActions.updateMemberCommentAsAdmin(legacyId, "noted")
        ).toEqual({ success: true })
        expect(
          await accountActions.updateAdminStatusAsAdmin(legacyId, "approval")
        ).toMatchObject({ success: true })
        expect(
          await accountActions.updateAdminStatusAsAdmin(legacyId, null)
        ).toMatchObject({ success: true })
      })

      expect(await displayNameOf(legacyId)).toBe(`Legacy Renamed ${suffix}`)
      const [row] = await db.runQuery<{
        comment: string
        admin_status: string | null
      }>(`SELECT comment, admin_status FROM members WHERE member_id = $1`, [
        legacyId,
      ])
      expect(row).toEqual({ comment: "noted", admin_status: null })
      expect(await consentOf(legacyId)).toBe(false)
    })

    it("leaves nothing behind when the database refuses inside it", async () => {
      asSuperadmin()
      // right after the rename above, the slug waiting period blocks another
      const before = await displayNameOf(legacyId)
      const result = await withLock(legacyId, () =>
        accountActions.updateDisplayNameAsAdmin(legacyId, `Blocked ${suffix}`)
      )
      expect(result.success).toBe(false)
      expect(await displayNameOf(legacyId)).toBe(before)
      expect(await consentOf(legacyId)).toBe(false)
    })

    it("shows the consent only inside its own transaction", async () => {
      const { withLegacyConsentBypass } = await import("@/db/legacyConsent")
      await withLegacyConsentBypass(legacyId, async (client) => {
        const inside = await client.query<{ gdpr_consent: boolean }>(
          `SELECT gdpr_consent FROM members WHERE member_id = $1`,
          [legacyId]
        )
        expect(inside.rows[0].gdpr_consent).toBe(true)
        expect(await consentOf(legacyId)).toBe(false)
      })
    })
  })

  describe("who may write", () => {
    // each write, with arguments that would pass validation
    const writes: [string, (id: string) => Promise<{ error?: string }>][] = [
      [
        "profile",
        async (id) =>
          profileActions.updateMemberProfileAsAdmin(
            id,
            await memberModel.fetchAdminMemberById(id),
            ""
          ),
      ],
      [
        "display name",
        (id) => accountActions.updateDisplayNameAsAdmin(id, "Not Allowed"),
      ],
      [
        "slug",
        (id) => accountActions.updateMemberSlugAsAdmin(id, "not-allowed", ""),
      ],
      [
        "admin status",
        (id) => accountActions.updateAdminStatusAsAdmin(id, "admin"),
      ],
      [
        "comment",
        (id) => accountActions.updateMemberCommentAsAdmin(id, "not allowed"),
      ],
      ["delete", (id) => accountActions.deleteMemberAsAdmin(id)],
      ["log out", (id) => accountActions.logOutMemberAsAdmin(id)],
    ]

    const unchanged = async () => {
      const [row] = await db.runQuery<{ last_updated: string; n: string }>(
        `SELECT last_updated::text, (SELECT count(*) FROM members
                                      WHERE member_id = $1)::text AS n
           FROM members WHERE member_id = $1`,
        [memberId]
      )
      return row
    }

    it.each(writes)(
      "refuses %s to anyone but a superadmin",
      async (_name, write) => {
        const before = await unchanged()
        for (const session of [
          anonymous,
          member({ memberId }),
          admin({ memberId: otherSuperadminId, role: "admin" }),
        ]) {
          auth.mockResolvedValue(session)
          const result = await write(memberId)
          expect(result.error).toBeTruthy()
        }
        expect(await unchanged()).toEqual(before)
      }
    )

    it.each(writes)(
      "refuses %s without the superadmin's own lock",
      async (_name, write) => {
        const before = await unchanged()
        asSuperadmin()
        // no lock at all
        expect(await write(memberId)).toMatchObject({ lockLost: true })

        // another superadmin holds it
        await memberModel.lockMemberRecord(memberId, otherSuperadminId)
        try {
          expect(await write(memberId)).toMatchObject({ lockLost: true })
        } finally {
          const lock = await memberModel.ownLock(memberId, otherSuperadminId)
          await memberModel.unlockMemberRecord(
            memberId,
            otherSuperadminId,
            lock?.token ?? ""
          )
        }
        expect(await unchanged()).toEqual(before)
      }
    )
  })

  describe("what each write does", () => {
    it("previews and sets a slug", async () => {
      asSuperadmin()
      await db.runQuery(
        `DELETE FROM hist_attributes WHERE member_id = $1 AND attribute = 'slug'`,
        [memberId]
      )
      const preview = await accountActions.previewSlugAsAdmin(
        memberId,
        `Preview Name ${suffix}`
      )
      expect(preview.error).toBeNull()
      expect(preview.slug).toMatch(/^preview-name-/)

      const slugRaw = `admin-slug-${suffix.replace(/[^a-z0-9]/g, "")}`
      const result = await withLock(memberId, () =>
        accountActions.updateMemberSlugAsAdmin(memberId, slugRaw, "")
      )
      expect(result).toMatchObject({ success: true })
      expect(result.member?.slugRaw).toBe(slugRaw)
    })

    it("deletes a member", async () => {
      asSuperadmin()
      const id = await createMember()
      const result = await withLock(id, () =>
        accountActions.deleteMemberAsAdmin(id)
      )
      expect(result).toEqual({ success: true })
      expect(await accountActions.checkMemberExistsAsAdmin(id)).toMatchObject({
        exists: false,
      })
    })

    it("logs a member out and releases the records she locked as an admin", async () => {
      asSuperadmin()
      // the other superadmin holds a lock on some member record
      await memberModel.lockMemberRecord(memberId, otherSuperadminId)
      const result = await withLock(otherSuperadminId, () =>
        accountActions.logOutMemberAsAdmin(otherSuperadminId)
      )
      expect(result).toMatchObject({ success: true, self: false })
      expect(
        await memberModel.memberLockState(memberId, otherSuperadminId)
      ).toBe("expired")
    })

    it("resends and revokes an invitation", async () => {
      asSuperadmin()
      const id = await applications.createAdminOnlyInvite(
        {
          email: `invite-${suffix}@example.test`,
          firstName: "Invited",
          lastName: "Admin",
          adminStatus: "approval",
        },
        superadminId,
        newLinkSecret().hash
      )
      if (!id) {
        throw new Error("fixture: invite failed")
      }
      expect(
        await withLock(String(id), () =>
          accountActions.resendInvite(String(id))
        )
      ).toEqual({ success: true })
      expect(
        await withLock(String(id), () =>
          accountActions.revokeInvite(String(id))
        )
      ).toEqual({ success: true })
      expect(await memberModel.getMemberStatus(String(id))).toBeNull()
    })
  })
})
