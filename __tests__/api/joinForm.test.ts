/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { newLinkSecret } from "@/lib/linkToken"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

jest.mock("@/lib/email", () => ({ sendMail: jest.fn() }))

// the action reads the visitor's address from the request headers
let requestHeaders = new Headers()
jest.mock("next/headers", () => ({
  headers: async () => requestHeaders,
}))

// the verification token goes through crypto.ts, which needs it
process.env.APP_SECRET_KEY ??= "test-secret"

dbTests("submitJoinForm", () => {
  let db: typeof import("@/db/db")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let authModel: typeof import("@/db/models/authModel")
  let rateLimit: typeof import("@/lib/rateLimit")
  let submitJoinForm: typeof import("@/app/join/actions").submitJoinForm
  let emailExistsCode: string
  let tooManyAttemptsError: string
  const addresses: string[] = []
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  let counter = 0
  let workfield: string

  beforeAll(async () => {
    db = await import("@/db/db")
    applications = await import("@/db/models/memberApplicationModel")
    memberModel = await import("@/db/models/memberModel")
    authModel = await import("@/db/models/authModel")
    rateLimit = await import("@/lib/rateLimit")
    ;({ submitJoinForm } = await import("@/app/join/actions"))
    ;({ emailExistsCode, tooManyAttemptsError } =
      await import("@/lib/validation/errorMessages"))
    ;[{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
  })

  afterAll(async () => {
    for (const email of addresses) {
      const member = await authModel.findPossibleMemberByEmail(email)
      if (member) {
        await memberModel.deleteMember(String(member.member_id))
      }
    }
    await db?.pool?.end()
  })

  const newAddress = () => {
    const email = `join-${suffix}-${++counter}@example.test`
    addresses.push(email)
    return email
  }

  const form = (email: string) => ({
    email,
    firstName: "Joining",
    lastName: "Applicant",
    artistName: "",
    website: `https://example.test/join-${suffix}-${counter}`,
    workfields: [workfield],
    joinMotive: "",
    genderQuestion: "yes",
    genderDetail: "",
    mailingList: false,
    gdprConsent: true,
  })

  async function applied(email: string) {
    const result = await applications.createMemberApplication(
      form(email),
      newLinkSecret().hash
    )
    if (result.isErr()) {
      throw new Error("fixture: application failed")
    }
    return String(result.value)
  }

  // the deadline belongs to the trigger
  async function expire(memberId: string) {
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      await client.query(
        `UPDATE members
            SET email_verify_until = current_timestamp - interval '1 minute'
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

  it("accepts a new address", async () => {
    const result = await submitJoinForm(form(newAddress()))
    expect(result.success).toBe(true)
  })

  it("keeps nothing if the mail fails, so a second try works", async () => {
    const { sendMail } = (await import("@/lib/email")) as unknown as {
      sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
    }
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
    sendMail.mockRejectedValueOnce(new Error("mail server down"))
    const email = newAddress()
    const result = await submitJoinForm(form(email))
    errorSpy.mockRestore()
    expect(result.success).toBeUndefined()
    expect(result.error).toContain("submit your application again later")
    expect(await authModel.findPossibleMemberByEmail(email)).toBeNull()
    expect((await submitJoinForm(form(email))).success).toBe(true)
  })

  it("refuses a known address", async () => {
    const email = newAddress()
    await applied(email)
    const result = await submitJoinForm(form(email))
    expect(result).toMatchObject({
      success: false,
      errors: { email: emailExistsCode },
    })
  })

  it("replaces an application whose link has expired", async () => {
    const email = newAddress()
    const oldId = await applied(email)
    await expire(oldId)

    const result = await submitJoinForm(form(email))
    expect(result.success).toBe(true)
    expect(await memberModel.getMemberStatus(oldId)).toBeNull()
    const member = await authModel.findPossibleMemberByEmail(email)
    expect(member?.member_status).toBe("applicant")
    expect(String(member?.member_id)).not.toBe(oldId)
  })

  it("still shows the field errors when validation fails", async () => {
    const result = await submitJoinForm({
      ...form(newAddress()),
      firstName: "",
    })
    expect(result.success).toBe(false)
    expect(result.errors?.firstName).toBeDefined()
  })

  it("refuses over the limit", async () => {
    rateLimit.resetRateLimits()
    requestHeaders = new Headers({ "x-forwarded-for": "1.1.1.1" })
    try {
      for (let i = 0; i < rateLimit.limits.join.perIp.limit; i++) {
        rateLimit.isRateLimited(requestHeaders, "join")
      }
      expect(await submitJoinForm(form(newAddress()))).toEqual({
        success: false,
        error: tooManyAttemptsError,
      })
    } finally {
      requestHeaders = new Headers()
    }
  })
})
