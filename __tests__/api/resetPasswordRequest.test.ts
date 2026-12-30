/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
import { NextRequest } from "next/server"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

jest.mock("@/lib/email", () => ({ sendMail: jest.fn() }))

// the legacy mail's token goes through crypto.ts, which needs it
process.env.APP_SECRET_KEY ??= "test-secret"

dbTests("POST /api/auth/reset-password-request", () => {
  let db: typeof import("@/db/db")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let authModel: typeof import("@/db/models/authModel")
  let rateLimit: typeof import("@/lib/rateLimit")
  let maxCatalogModel: typeof import("@/db/models/maxCatalogModel")
  let formatDuration: typeof import("@/lib/timeFormat").formatDuration
  let POST: typeof import("@/app/api/auth/reset-password-request/route").POST
  let sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
  const created: string[] = []
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  let counter = 0

  beforeAll(async () => {
    db = await import("@/db/db")
    applications = await import("@/db/models/memberApplicationModel")
    memberModel = await import("@/db/models/memberModel")
    authModel = await import("@/db/models/authModel")
    rateLimit = await import("@/lib/rateLimit")
    maxCatalogModel = await import("@/db/models/maxCatalogModel")
    ;({ formatDuration } = await import("@/lib/timeFormat"))
    ;({ POST } = await import("@/app/api/auth/reset-password-request/route"))
    ;({ sendMail } = (await import("@/lib/email")) as unknown as {
      sendMail: typeof sendMail
    })
  })

  afterAll(async () => {
    for (const id of created) {
      await memberModel.deleteMember(id)
    }
    await db?.pool?.end()
  })

  const call = (email: string, ip?: string) =>
    POST(
      new NextRequest("http://test.local/api/auth/reset-password-request", {
        method: "POST",
        headers: ip ? { "x-forwarded-for": ip } : {},
        body: JSON.stringify({ email }),
      })
    )

  // the one mail the call sent
  async function mailFor(email: string) {
    sendMail.mockClear()
    const response = await call(email)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ nextState: "success" })
    expect(sendMail).toHaveBeenCalledTimes(1)
    expect(sendMail.mock.calls[0][0]).toBe(email)
    return sendMail.mock.calls[0][1]
  }

  const deadlines = async (memberId: string | number) =>
    (
      await db.runQuery<{ email_verify_until: Date; account_until: Date }>(
        `SELECT email_verify_until, account_until FROM members
          WHERE member_id = $1`,
        [memberId]
      )
    )[0]

  async function applicant() {
    const email = `reset-${suffix}-${++counter}@example.test`
    const linkSecret = newLinkSecret()
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
    const result = await applications.createMemberApplication(
      {
        email,
        firstName: "Resetting",
        lastName: "Applicant",
        artistName: "",
        website: `https://example.test/reset-${suffix}-${counter}`,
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
    return { memberId, email, token: linkFor(linkSecret, memberId) }
  }

  async function approved() {
    const fixture = await applicant()
    const { link: accountToken, hash } = createLinkToken(fixture.memberId)
    await authModel.redeemVerifyEmailHash(fixture.token)
    if (
      !(await applications.approveMemberApplication(fixture.memberId, hash))
    ) {
      throw new Error("fixture: approval failed")
    }
    return { ...fixture, accountToken }
  }

  // the seed's members are all legacy members
  async function member() {
    const fixture = await approved()
    const [{ geo_id: geoId }] = await db.runQuery<{ geo_id: number }>(
      `SELECT geo_id FROM geo.geo_v ORDER BY geo_id LIMIT 1`
    )
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
        ORDER BY name LIMIT 1`
    )
    const result = await applications.createAccount({
      token: fixture.accountToken,
      firstName: "Resetting",
      lastName: "Member",
      nickname: null,
      displayName: `Resetting Member ${suffix}-${counter}`,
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
      throw new Error("fixture: createAccount failed")
    }
    return fixture
  }

  async function invited() {
    const email = `invited-${suffix}-${++counter}@example.test`
    const [{ member_id: inviter }] = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members WHERE admin_status = 'superadmin'
        ORDER BY member_id LIMIT 1`
    )
    const linkSecret = newLinkSecret()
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
    return {
      memberId: String(memberId),
      email,
      token: linkFor(linkSecret, memberId),
    }
  }

  // only read, never changed
  async function legacyMember() {
    const [row] = await db.runQuery<{ email: string }>(
      `SELECT email_tobe AS email FROM members
        WHERE member_status = 'member'
          AND email_tobe IS NOT NULL
          AND old_login IS NOT NULL
        ORDER BY member_id LIMIT 1`
    )
    return row
  }

  async function withNewAddress() {
    const { memberId } = await member()
    const newAddress = `new-${suffix}-${++counter}@example.test`
    await authModel.createVerifyEmailHash(
      memberId,
      newLinkSecret().hash,
      newAddress
    )
    return { memberId, newAddress }
  }

  // the deadlines belong to the trigger
  async function expire(
    memberId: string | number,
    column: "email_verify_until" | "account_until"
  ) {
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      await client.query(
        `UPDATE members SET ${column} = current_timestamp - interval '1 minute'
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

  const statusOf = (memberId: string) => memberModel.getMemberStatus(memberId)

  it("tells a failed mail apart from other errors", async () => {
    const { email } = await applicant()
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
    sendMail.mockRejectedValueOnce(new Error("mail server down"))
    const response = await call(email)
    errorSpy.mockRestore()
    expect(response.status).toBe(500)
    expect(await response.json()).toEqual({ errors: ["email-not-sent"] })
  })

  it("answers 404 and mails nothing for an unknown address", async () => {
    sendMail.mockClear()
    const response = await call(`nobody-${suffix}@example.test`)
    expect(response.status).toBe(404)
    expect(await response.json()).toEqual({ errors: ["email-not-found"] })
    expect(sendMail).not.toHaveBeenCalled()
  })

  it("mails a member a reset link", async () => {
    const { email } = await member()
    const mail = await mailFor(email)
    expect(mail.subject).toBe("password reset request for femalepressure.net")
    expect(mail.body).toContain("/member/reset-password?token=")
  })

  it("mails a legacy member the link to the legacy reset page", async () => {
    const { email } = await legacyMember()
    const mail = await mailFor(email)
    expect(mail.body).toContain("/member/legacy-reset/")
    const validFor = await maxCatalogModel.getMaxCatalogInterval(
      "members",
      "old_login_reset_password"
    )
    expect(mail.body).toContain(
      `the link is valid for ${formatDuration(validFor)}.`
    )
  })

  it("reminds an unverified applicant, without a new link", async () => {
    const { memberId, email } = await applicant()
    const before = await deadlines(memberId)
    const mail = await mailFor(email)
    expect(mail.subject).toBe("please finish your application")
    expect(mail.body).toContain("it's still valid for")
    expect(await deadlines(memberId)).toEqual(before)
  })

  it("tells a verified applicant her application is being reviewed", async () => {
    const { email, token } = await applicant()
    await authModel.redeemVerifyEmailHash(token)
    const mail = await mailFor(email)
    expect(mail.subject).toBe("your application is being reviewed")
  })

  it("reminds an approved member, without a new link", async () => {
    const { memberId, email } = await approved()
    const before = await deadlines(memberId)
    const mail = await mailFor(email)
    expect(mail.subject).toBe("please create your account")
    expect(mail.body).toContain("it's still valid for")
    expect(await deadlines(memberId)).toEqual(before)
  })

  it("reminds an invited admin of the invitation link", async () => {
    const { memberId, email } = await invited()
    const before = await deadlines(memberId)
    const mail = await mailFor(email)
    expect(mail.subject).toBe("please use your invitation link")
    expect(await deadlines(memberId)).toEqual(before)
  })

  it("reminds a member to verify her new address", async () => {
    const { newAddress } = await withNewAddress()
    const mail = await mailFor(newAddress)
    expect(mail.subject).toBe("please verify your new email address")
  })

  it("deletes an expired application and says so", async () => {
    const { memberId, email } = await applicant()
    await expire(memberId, "email_verify_until")
    const mail = await mailFor(email)
    expect(mail.subject).toBe("your email verification link has expired")
    expect(await statusOf(memberId)).toBeNull()
  })

  it("deletes an expired invitation and says so", async () => {
    const { memberId, email } = await invited()
    await expire(memberId, "email_verify_until")
    const mail = await mailFor(email)
    expect(mail.subject).toBe("your invitation link has expired")
    expect(await statusOf(memberId)).toBeNull()
  })

  it("sends the nightly job's mail for an expired account link, then deletes", async () => {
    const { memberId, email } = await approved()
    await expire(memberId, "account_until")
    const mail = await mailFor(email)
    expect(mail.subject).toBe("your create account link has expired")
    expect(await statusOf(memberId)).toBeNull()
  })

  it("sends an invited admin whose account link expired the invitation mail", async () => {
    const { memberId, email, token } = await invited()
    await authModel.redeemVerifyEmailHash(token)
    expect(await statusOf(memberId)).toBe("approved")
    await expire(memberId, "account_until")
    const mail = await mailFor(email)
    expect(mail.subject).toBe("your invitation link has expired")
    expect(await statusOf(memberId)).toBeNull()
  })

  it("clears an expired new address and says so", async () => {
    const { memberId, newAddress } = await withNewAddress()
    await expire(memberId, "email_verify_until")
    const mail = await mailFor(newAddress)
    expect(mail.subject).toBe(
      "the link to verify your new email address has expired"
    )
    expect(await authModel.findPossibleMemberByEmail(newAddress)).toBeNull()
  })

  it("answers 429 over the limit for one address", async () => {
    rateLimit.resetRateLimits()
    const email = `limited-${suffix}@example.test`
    const { limit } = rateLimit.limits.reset.perEmail
    for (let i = 0; i < limit; i++) {
      expect((await call(email, `1.1.1.${i}`)).status).toBe(404)
    }
    const response = await call(email, "2.2.2.2")
    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ errors: ["too-many-requests"] })
  })
})
