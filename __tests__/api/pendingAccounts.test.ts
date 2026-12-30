/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
import { notLoggedInProblem } from "@/lib/sessionEnded"
import {
  emailExistsCode,
  lockNotHeldError,
  lockTakenError,
} from "@/lib/validation/errorMessages"
import { admin, anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// requireSuperadminSession calls auth inside auth-server, where a mocked auth
// would not reach it; this is the same check against the mock
jest.mock("@/lib/auth-server", () => {
  const { notLoggedInProblem } =
    jest.requireActual<typeof import("@/lib/sessionEnded")>(
      "@/lib/sessionEnded"
    )
  const auth = jest.fn()
  class AuthenticationError extends Error {}
  return {
    auth,
    AuthenticationError,
    requireSuperadminSession: async () => {
      const session = (await auth()) as { user?: { role?: string } } | null
      if (!session?.user) {
        return { problem: notLoggedInProblem, session: null }
      }
      if (session.user.role !== "superadmin") {
        return { problem: "not authorized", session: null }
      }
      return { problem: null, session }
    },
  }
})

jest.mock("@/lib/email", () => ({ sendMail: jest.fn() }))

// auth-plugin, for canRevokeApproval, imports better-auth's endpoint builder,
// which jest cannot load (esm only); the plugin's endpoints aren't used here
jest.mock("better-auth/api", () => ({ createAuthEndpoint: jest.fn() }))

// the pending-accounts page (resend the link, revoke an approval) and the
// admin_only invite
dbTests("pending accounts and invites", () => {
  let db: typeof import("@/db/db")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let authModel: typeof import("@/db/models/authModel")
  let pending: typeof import("@/app/admin/join-requests/pending-accounts/actions")
  let invite: typeof import("@/app/admin/admin-members/invite-admin-only/actions")
  let auth: AuthMock
  let sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
  let adminId: string
  let otherAdminId: string
  let regular: { member_id: string; email: string }
  const created: string[] = []
  const invited: string[] = []
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  let counter = 0

  beforeAll(async () => {
    db = await import("@/db/db")
    applications = await import("@/db/models/memberApplicationModel")
    memberModel = await import("@/db/models/memberModel")
    authModel = await import("@/db/models/authModel")
    pending = await import("@/app/admin/join-requests/pending-accounts/actions")
    invite = await import("@/app/admin/admin-members/invite-admin-only/actions")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ sendMail } = (await import("@/lib/email")) as unknown as {
      sendMail: typeof sendMail
    })
    ;[{ member_id: adminId }, { member_id: otherAdminId }] = await db.runQuery<{
      member_id: string
    }>(
      `SELECT member_id::text FROM members WHERE admin_status = 'superadmin'
          ORDER BY member_id LIMIT 2`
    )
    ;[regular] = await db.runQuery<{ member_id: string; email: string }>(
      `SELECT member_id::text, email FROM members
        WHERE member_status = 'member' AND admin_status IS NULL
          AND email IS NOT NULL
        ORDER BY member_id LIMIT 1`
    )
  })

  afterAll(async () => {
    for (const id of created) {
      await memberModel.deleteMember(id)
    }
    for (const id of invited) {
      await applications.deleteInvitedMember(id)
    }
    await db?.pool?.end()
  })

  const as = (role: "approval" | "admin" | "superadmin", id = adminId) =>
    auth.mockResolvedValue(admin({ memberId: id, role }))

  // an applicant through the app's chain: applied, verified, approved
  async function approved() {
    const email = `pending-${suffix}-${++counter}@example.test`
    const linkSecret = newLinkSecret()
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
    const result = await applications.createMemberApplication(
      {
        email,
        firstName: "Pending",
        lastName: "Applicant",
        artistName: "",
        website: `https://example.test/pending-${suffix}-${counter}`,
        workfields: [workfield],
        joinMotive: "",
        genderQuestion: "yes",
        genderDetail: "",
        mailingList: false,
        gdprConsent: true,
      },
      linkSecret.hash
    )
    if (result.isErr()) {
      throw new Error("fixture: application failed")
    }
    const memberId = String(result.value)
    created.push(memberId)
    await authModel.redeemVerifyEmailHash(linkFor(linkSecret, memberId))
    const { link: accountToken, hash } = createLinkToken(memberId)
    if (!(await applications.approveMemberApplication(memberId, hash))) {
      throw new Error("fixture: approval failed")
    }
    return { memberId, email, accountToken }
  }

  // account_until belongs to the trigger
  async function expire(memberId: string) {
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      await client.query(
        `UPDATE members SET account_until = current_timestamp - interval '1 day'
          WHERE member_id = $1`,
        [memberId]
      )
      await client.query("COMMIT")
    } catch (error) {
      await client.query("ROLLBACK")
      throw error
    } finally {
      client.release()
    }
  }

  // the panel holds the lock while an admin works on the record
  async function withLock<T>(
    memberId: string,
    work: () => Promise<T>,
    holder = adminId
  ) {
    await memberModel.lockMemberRecord(memberId, holder)
    try {
      return await work()
    } finally {
      const lock = await memberModel.ownLock(memberId, holder)
      if (lock) {
        await memberModel.unlockMemberRecord(memberId, holder, lock.token)
      }
    }
  }

  const lastMail = () => {
    const [to, email] = sendMail.mock.calls.at(-1) ?? []
    return { to, body: email?.body ?? "" }
  }

  describe("resend the create-account link", () => {
    const resend = (id: string, email: string) =>
      pending.resendCreateAccountLink(id, email, "Pending")

    it("asks a logged-out admin to log in, and refuses a member", async () => {
      const { memberId, email } = await approved()
      auth.mockResolvedValue(anonymous)
      expect(await resend(memberId, email)).toEqual({
        ok: false,
        error: notLoggedInProblem,
      })
      auth.mockResolvedValue(member({ memberId: regular.member_id }))
      await expect(resend(memberId, email)).rejects.toThrow()
    })

    it("needs the admin's own lock", async () => {
      const { memberId, email } = await approved()
      as("approval")
      expect(await resend(memberId, email)).toEqual({
        ok: false,
        error: lockNotHeldError,
        lockLost: true,
      })
      expect(
        await withLock(memberId, () => resend(memberId, email), otherAdminId)
      ).toEqual({ ok: false, error: lockTakenError, lockLost: true })
    })

    it("sends a new link, valid again after the old one expired", async () => {
      const { memberId, email, accountToken } = await approved()
      await expire(memberId)
      as("approval")
      sendMail.mockClear()

      const result = await withLock(memberId, () => resend(memberId, email))
      expect(result).toMatchObject({ ok: true })
      expect(result.ok && result.account_until.getTime() > Date.now()).toBe(
        true
      )
      expect(
        await applications.getExpiredAccountRecipient(Number(memberId))
      ).toBeNull()

      const { to, body } = lastMail()
      expect(to).toBe(email)
      const token = body.match(/create-account\?token=([^\s&]+)/)?.[1]
      expect(token).toBeDefined()
      expect(
        (await applications.checkAccountHash(decodeURIComponent(token!)))
          ?.memberId
      ).toBe(Number(memberId))
      expect(await applications.checkAccountHash(accountToken)).toBeNull()
    })

    it("tells when the account is no longer pending", async () => {
      as("approval")
      expect(
        await withLock(regular.member_id, () =>
          resend(regular.member_id, regular.email)
        )
      ).toEqual({
        ok: false,
        error: "the link could not be sent, the account is no longer pending",
      })
    })
  })

  describe("revoke an approval", () => {
    it("needs admin, the lock and a reason", async () => {
      const { memberId } = await approved()
      as("approval")
      expect(await pending.revokeApproval(memberId, "by mistake")).toEqual({
        ok: false,
        error: "you are not authorized to revoke approvals",
      })
      as("admin")
      expect(await pending.revokeApproval(memberId, "by mistake")).toEqual({
        ok: false,
        error: lockNotHeldError,
        lockLost: true,
      })
      expect(
        await withLock(memberId, () => pending.revokeApproval(memberId, "  "))
      ).toEqual({ ok: false, error: "please give a reason for the revocation" })
      expect(await memberModel.getMemberStatus(memberId)).toBe("approved")
    })

    it("deletes the approved member and mails the reason", async () => {
      const { memberId, email } = await approved()
      as("admin")
      sendMail.mockClear()
      expect(
        await withLock(memberId, () =>
          pending.revokeApproval(memberId, "approved by mistake")
        )
      ).toEqual({ ok: true })
      expect(await memberModel.getMemberStatus(memberId)).toBeNull()
      const { to, body } = lastMail()
      expect(to).toBe(email)
      expect(body).toContain("approved by mistake")
    })

    it("revokes although the mail fails, and hands the mail back", async () => {
      const { memberId, email } = await approved()
      as("admin")
      const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
      sendMail.mockRejectedValueOnce(new Error("mail server down"))
      const result = await withLock(memberId, () =>
        pending.revokeApproval(memberId, "approved by mistake")
      )
      errorSpy.mockRestore()
      expect(result).toMatchObject({ ok: true, unsentMail: { to: email } })
      expect(await memberModel.getMemberStatus(memberId)).toBeNull()
    })

    it("cannot revoke once the account exists", async () => {
      as("admin")
      expect(
        await withLock(regular.member_id, () =>
          pending.revokeApproval(regular.member_id, "by mistake")
        )
      ).toEqual({
        ok: false,
        error:
          "this approval can no longer be revoked, the approved member may have already created their account",
      })
      expect(await memberModel.getMemberStatus(regular.member_id)).toBe(
        "member"
      )
    })
  })

  describe("invite an admin_only member", () => {
    const form = (fields: Record<string, string>) => {
      const data = new FormData()
      const values = {
        email: `invite-${suffix}-${++counter}@example.test`,
        firstName: "Invited",
        lastName: "Admin",
        adminStatus: "approval",
        ...fields,
      }
      for (const [key, value] of Object.entries(values)) {
        data.set(key, value)
      }
      return { data, email: values.email }
    }

    it("is for superadmins only", async () => {
      as("admin")
      expect(await invite.inviteAdminOnly({}, form({}).data)).toEqual({
        success: false,
        error: "not authorized",
      })
    })

    it("returns field errors for an invalid form", async () => {
      as("superadmin")
      const result = await invite.inviteAdminOnly(
        {},
        form({ firstName: "", adminStatus: "member" }).data
      )
      expect(result.success).toBe(false)
      expect(Object.keys(result.errors ?? {}).sort()).toEqual([
        "adminStatus",
        "firstName",
      ])
    })

    it("refuses an email that's taken", async () => {
      as("superadmin")
      expect(
        await invite.inviteAdminOnly({}, form({ email: regular.email }).data)
      ).toEqual({ success: false, errors: { email: emailExistsCode } })
    })

    it("creates the invited row and mails the link", async () => {
      as("superadmin")
      sendMail.mockClear()
      const { data, email } = form({})
      expect(await invite.inviteAdminOnly({}, data)).toEqual({ success: true })

      const rows = await db.runQuery<{
        member_id: string
        invited: string
        inviter_id: string
        member_status: string
      }>(
        `SELECT member_id::text, invited::text, inviter_id::text,
                member_status::text
           FROM members WHERE email_tobe = $1`,
        [email]
      )
      invited.push(...rows.map((r) => r.member_id))
      expect(rows).toEqual([
        {
          member_id: expect.any(String),
          invited: "approval",
          inviter_id: adminId,
          member_status: "applicant",
        },
      ])
      const { to, body } = lastMail()
      expect(to).toBe(email)
      expect(body).toContain("/member/verify-email-redeem/")
    })
  })
})
