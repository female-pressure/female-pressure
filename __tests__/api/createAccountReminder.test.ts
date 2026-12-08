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

// the route maintenance.sh calls each night for an approved member whose
// create-account link expires soon: new link, log entry and mail, once
dbTests("create account reminder", () => {
  let db: typeof import("@/db/db")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let authModel: typeof import("@/db/models/authModel")
  let route: typeof import("@/app/api/internal/create-account-reminder/route")
  let sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
  let dir: string
  let logFile: string
  let addedReminderRow = false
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
    route = await import("@/app/api/internal/create-account-reminder/route")
    ;({ sendMail } = (await import("@/lib/email")) as unknown as {
      sendMail: typeof sendMail
    })
    // a database without the row yet gets it for this run only
    const inserted = await db.runQuery(
      `INSERT INTO max_catalog (table_name, type, interval)
       VALUES ('members', 'create_account_reminder', '2 days')
       ON CONFLICT DO NOTHING
       RETURNING type`
    )
    addedReminderRow = inserted.length === 1
    dir = await mkdtemp(join(tmpdir(), "create-account-reminder-"))
    logFile = join(dir, "maintenance.log")
  })

  afterAll(async () => {
    delete process.env.MAINTENANCE_SECRET
    for (const id of created) {
      await memberModel.deleteMember(id)
    }
    if (addedReminderRow) {
      await db.runQuery(
        `DELETE FROM max_catalog
          WHERE table_name = 'members' AND type = 'create_account_reminder'`
      )
    }
    await rm(dir, { recursive: true, force: true })
    await db?.pool?.end()
  })

  // an applicant through the app's chain: applied, verified, approved
  async function approved(): Promise<{ memberId: string; email: string }> {
    const email = `reminder-${suffix}-${++counter}@example.test`
    const linkSecret = newLinkSecret()
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
    const result = await applications.createMemberApplication(
      {
        email,
        firstName: "Reminded",
        lastName: "Applicant",
        artistName: "",
        website: `https://example.test/reminder-${suffix}-${counter}`,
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

  // account_until belongs to the trigger
  async function dueSoon(memberId: string) {
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      await client.query(
        `UPDATE members
            SET account_until = current_timestamp + interval '1 hour'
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

  const linkState = async (memberId: string) => {
    const [row] = await db.runQuery<{
      account_hash: string
      renewed: boolean
      reminders: number
    }>(
      `SELECT account_hash
            , account_until > current_timestamp + interval '1 day' AS renewed
            , (SELECT count(*)::int FROM log l
                WHERE l.member_id = m.member_id
                  AND l.reason = 'create_account_reminder') AS reminders
         FROM members m
        WHERE member_id = $1`,
      [memberId]
    )
    return row
  }

  const renew = (memberId: string, token: string) =>
    db.withTransaction((client) =>
      applications.renewAccountLinkForReminder(client, Number(memberId), token)
    )

  const call = (body: unknown, key: string | null = secret) =>
    route.POST(
      new NextRequest(
        "http://test.local/api/internal/create-account-reminder",
        {
          method: "POST",
          headers: key ? { "x-maintenance-secret": key } : {},
          body: JSON.stringify(body),
        }
      )
    )

  describe("the model", () => {
    it("renews the link of a member who is due, once", async () => {
      const { memberId, email } = await approved()
      expect(await renew(memberId, newLinkSecret().hash)).toBeNull()

      await dueSoon(memberId)
      const before = await linkState(memberId)
      expect(await renew(memberId, newLinkSecret().hash)).toEqual({
        email,
        greeting_name: "Reminded",
      })
      const after = await linkState(memberId)
      expect(after.account_hash).not.toBe(before.account_hash)
      expect(after.renewed).toBe(true)
      expect(after.reminders).toBe(1)

      await dueSoon(memberId)
      expect(await renew(memberId, newLinkSecret().hash)).toBeNull()
      expect((await linkState(memberId)).reminders).toBe(1)
    })
  })

  describe("the route", () => {
    it("answers 401 without the secret or with a wrong one", async () => {
      expect((await call({ member_id: 1 }, null)).status).toBe(401)
      expect((await call({ member_id: 1 }, `${secret}x`)).status).toBe(401)
    })

    it("answers 400 without a member id", async () => {
      const response = await call({ member_id: "5" })
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({ errors: ["member-id-missing"] })
    })

    it("sends nothing to a member who is not due", async () => {
      const { memberId } = await approved()
      sendMail.mockClear()
      await writeFile(logFile, "")

      const response = await call({ member_id: Number(memberId), log: logFile })
      expect(response.status).toBe(404)
      expect(sendMail).not.toHaveBeenCalled()
      expect(await readFile(logFile, "utf8")).toBe(
        "create_account_reminder: member not found or not due, nothing sent\n"
      )
    })

    it("mails a new link and logs the reminder", async () => {
      const { memberId, email } = await approved()
      await dueSoon(memberId)
      sendMail.mockClear()

      const response = await call({ member_id: Number(memberId) })
      expect(response.status).toBe(204)
      expect(sendMail).toHaveBeenCalledTimes(1)
      const [to, mail] = sendMail.mock.calls[0]
      expect(to).toBe(email)
      expect(mail.subject).toBe("reminder: create your female:pressure account")
      const token = mail.body.match(/create-account\?token=([^\s]+)/)?.[1]
      expect(token).toBeDefined()
      expect(
        await applications.checkAccountHash(decodeURIComponent(token!))
      ).toMatchObject({ memberId: Number(memberId), expired: false })
      expect((await linkState(memberId)).reminders).toBe(1)
    })

    it("changes nothing when the mail fails, for the next night", async () => {
      const { memberId } = await approved()
      await dueSoon(memberId)
      const before = await linkState(memberId)
      sendMail.mockClear()
      sendMail.mockRejectedValueOnce(new Error("mail server down"))
      const consoleErrors = jest
        .spyOn(console, "error")
        .mockImplementation(() => {})
      try {
        const response = await call({ member_id: Number(memberId) })
        expect(response.status).toBe(500)
      } finally {
        consoleErrors.mockRestore()
      }
      expect(await linkState(memberId)).toEqual(before)
    })
  })
})
