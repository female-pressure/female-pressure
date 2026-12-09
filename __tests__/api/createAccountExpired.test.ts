/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
import { mkdtemp, readFile, rm, writeFile } from "fs/promises"
import { tmpdir } from "os"
import { join } from "path"
import { NextRequest } from "next/server"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

jest.mock("@/lib/email", () => ({ sendMail: jest.fn() }))

// the route account-links.sh calls hourly for an approved member whose
// create-account link has expired: mail first, then delete
dbTests("create account expired", () => {
  let db: typeof import("@/db/db")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let authModel: typeof import("@/db/models/authModel")
  let route: typeof import("@/app/api/internal/create-account-expired/route")
  let sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
  let dir: string
  let logFile: string
  const created: string[] = []
  const secret = "test-maintenance-secret"
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  let counter = 0

  beforeAll(async () => {
    process.env.MAINTENANCE_SECRET = secret
    db = await import("@/db/db")
    applications = await import("@/db/models/memberApplicationModel")
    memberModel = await import("@/db/models/memberModel")
    authModel = await import("@/db/models/authModel")
    route = await import("@/app/api/internal/create-account-expired/route")
    ;({ sendMail } = (await import("@/lib/email")) as unknown as {
      sendMail: typeof sendMail
    })
    dir = await mkdtemp(join(tmpdir(), "create-account-expired-"))
    logFile = join(dir, "maintenance.log")
  })

  afterAll(async () => {
    delete process.env.MAINTENANCE_SECRET
    for (const id of created) {
      await memberModel.deleteMember(id)
    }
    await rm(dir, { recursive: true, force: true })
    await db?.pool?.end()
  })

  // an applicant through the app's chain: applied, verified, approved
  async function approved(): Promise<{ memberId: string; email: string }> {
    const email = `expired-${suffix}-${++counter}@example.test`
    const linkSecret = newLinkSecret()
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
    const result = await applications.createMemberApplication(
      {
        email,
        firstName: "Expiring",
        lastName: "Applicant",
        artistName: "",
        website: `https://example.test/expired-${suffix}-${counter}`,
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
    if (
      !(await applications.approveMemberApplication(
        memberId,
        createLinkToken(memberId).hash
      ))
    ) {
      throw new Error("fixture: approval failed")
    }
    return { memberId, email }
  }

  // account_until and nickname belong to the trigger and the member
  async function expire(memberId: string, nickname: string | null = null) {
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      await client.query(
        `UPDATE members
            SET account_until = current_timestamp - interval '1 day',
                nickname = $2
          WHERE member_id = $1`,
        [memberId, nickname]
      )
      await client.query("COMMIT")
    } catch (error) {
      await client.query("ROLLBACK")
      throw error
    } finally {
      client.release()
    }
  }

  const statusOf = (memberId: string) => memberModel.getMemberStatus(memberId)

  const call = (body: unknown, key: string | null = secret) =>
    route.POST(
      new NextRequest("http://test.local/api/internal/create-account-expired", {
        method: "POST",
        headers: key ? { "x-maintenance-secret": key } : {},
        body: JSON.stringify(body),
      })
    )

  const logged = () => readFile(logFile, "utf8")

  describe("the model", () => {
    it("finds only an approved member whose link has expired", async () => {
      const { memberId, email } = await approved()
      const id = Number(memberId)
      expect(await applications.getExpiredAccountRecipient(id)).toBeNull()

      await expire(memberId)
      expect(await applications.getExpiredAccountRecipient(id)).toEqual({
        email,
        greeting_name: "Expiring",
        invited: false,
      })
      await expire(memberId, "Nick")
      expect(
        (await applications.getExpiredAccountRecipient(id))?.greeting_name
      ).toBe("Nick")

      const [{ member_id: regular }] = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status = 'member'
          ORDER BY member_id LIMIT 1`
      )
      expect(await applications.getExpiredAccountRecipient(regular)).toBeNull()
      expect(await applications.deleteExpiredAccount(regular)).toBe(0)
    })

    it("logs an expiry without the admin of a stale lock", async () => {
      const { memberId } = await approved()
      const [{ member_id: adminId }] = await db.runQuery<{
        member_id: number
      }>(
        `SELECT member_id FROM members WHERE admin_status = 'superadmin'
          ORDER BY member_id LIMIT 1`
      )
      await memberModel.lockMemberRecord(memberId, String(adminId))
      await expire(memberId)
      expect(await applications.deleteExpiredAccount(Number(memberId))).toBe(1)
      const [row] = await db.runQuery<{ admin_id: number | null }>(
        `SELECT admin_id FROM log
          WHERE member_id = $1 AND action = 'delete row'`,
        [memberId]
      )
      expect(row.admin_id).toBeNull()
    })

    it("deletes only that member, and the trigger logs it", async () => {
      const { memberId } = await approved()
      expect(await applications.deleteExpiredAccount(Number(memberId))).toBe(0)
      expect(await statusOf(memberId)).toBe("approved")

      await expire(memberId)
      expect(await applications.deleteExpiredAccount(Number(memberId))).toBe(1)
      expect(await statusOf(memberId)).toBeNull()
      const rows = await db.runQuery<{ action: string; member_status: string }>(
        `SELECT action, member_status::text FROM log WHERE member_id = $1`,
        [memberId]
      )
      expect(rows).toContainEqual({
        action: "delete row",
        member_status: "approved",
      })
    })
  })

  describe("the route", () => {
    beforeAll(async () => {
      await writeFile(logFile, "")
    })

    it("answers 401 without the secret or with a wrong one", async () => {
      expect((await call({ member_id: 1 }, null)).status).toBe(401)
      expect((await call({ member_id: 1 }, `${secret}x`)).status).toBe(401)
    })

    it.each([
      [{}],
      [{ member_id: "5" }],
      [{ member_id: 0 }],
      [{ member_id: 1.5 }],
    ])("answers 400 for %j", async (body) => {
      const response = await call(body)
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({ errors: ["member-id-missing"] })
    })

    it("sends and deletes nothing for a member whose link is still valid", async () => {
      const { memberId } = await approved()
      sendMail.mockClear()
      await writeFile(logFile, "")

      const response = await call({ member_id: Number(memberId), log: logFile })
      expect(response.status).toBe(404)
      expect(sendMail).not.toHaveBeenCalled()
      expect(await statusOf(memberId)).toBe("approved")
      expect(await logged()).toBe(
        "create_account_expired: member not found or not expired, nothing sent or deleted\n"
      )
    })

    it("mails the address in the database, then deletes the row", async () => {
      const { memberId, email } = await approved()
      await expire(memberId)
      sendMail.mockClear()

      const response = await call({ member_id: Number(memberId), log: logFile })
      expect(response.status).toBe(204)
      expect(sendMail).toHaveBeenCalledTimes(1)
      expect(sendMail.mock.calls[0][0]).toBe(email)
      expect(await statusOf(memberId)).toBeNull()
    })

    it("sends an invited admin the invitation mail, not the join link", async () => {
      const email = `invited-${suffix}-${++counter}@example.test`
      const linkSecret = newLinkSecret()
      const [{ member_id: inviter }] = await db.runQuery<{
        member_id: number
      }>(
        `SELECT member_id FROM members WHERE admin_status = 'superadmin'
          ORDER BY member_id LIMIT 1`
      )
      const memberId = await applications.createAdminOnlyInvite(
        {
          email,
          firstName: "Invited",
          lastName: "Admin",
          adminStatus: "admin",
        },
        String(inviter),
        linkSecret.hash
      )
      if (!memberId) {
        throw new Error("fixture: invite failed")
      }
      created.push(String(memberId))
      await authModel.redeemVerifyEmailHash(linkFor(linkSecret, memberId))
      await expire(String(memberId))
      sendMail.mockClear()

      const response = await call({ member_id: Number(memberId), log: logFile })
      expect(response.status).toBe(204)
      expect(sendMail.mock.calls[0][1].subject).toBe(
        "your invitation link has expired"
      )
      expect(await statusOf(String(memberId))).toBeNull()
    })

    it("keeps the row when the mail fails, for the next night", async () => {
      const { memberId } = await approved()
      await expire(memberId)
      sendMail.mockClear()
      sendMail.mockRejectedValueOnce(new Error("mail server down"))
      const consoleErrors = jest
        .spyOn(console, "error")
        .mockImplementation(() => {})
      try {
        const response = await call({
          member_id: Number(memberId),
          log: logFile,
        })
        expect(response.status).toBe(500)
        expect(consoleErrors).toHaveBeenCalledWith(
          expect.any(String),
          expect.objectContaining({ message: "mail server down" })
        )
      } finally {
        consoleErrors.mockRestore()
      }
      expect(await statusOf(memberId)).toBe("approved")
      expect(
        await applications.getExpiredAccountRecipient(Number(memberId))
      ).not.toBeNull()
    })

    it("writes no line to a relative or missing log path", async () => {
      const { memberId } = await approved()
      await writeFile(logFile, "")
      const consoleErrors = jest
        .spyOn(console, "error")
        .mockImplementation(() => {})
      try {
        for (const log of ["maintenance.log", join(dir, "missing.log")]) {
          expect(
            (await call({ member_id: Number(memberId), log })).status
          ).toBe(404)
        }
        // the missing file is logged, the relative path just ignored
        expect(consoleErrors).toHaveBeenCalledTimes(1)
        expect(consoleErrors).toHaveBeenCalledWith(
          expect.any(String),
          expect.objectContaining({ code: "ENOENT" })
        )
      } finally {
        consoleErrors.mockRestore()
      }
      expect(await logged()).toBe("")
    })
  })
})
