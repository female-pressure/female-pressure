/**
 * @jest-environment node
 */
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from "@jest/globals"
import { NextRequest } from "next/server"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// member tokens go through crypto.ts, which needs it
process.env.APP_SECRET_KEY ??= "test-secret"

dbTests("POST /api/auth/legacy-reset", () => {
  let db: typeof import("@/db/db")
  let memberModel: typeof import("@/db/models/memberModel")
  let rateLimit: typeof import("@/lib/rateLimit")
  let verifyToken: typeof import("@/lib/verifyToken")
  let POST: typeof import("@/app/api/auth/legacy-reset/route").POST
  const created: string[] = []
  const short = Math.random().toString(36).slice(2, 9)
  let counter = 0

  beforeAll(async () => {
    db = await import("@/db/db")
    memberModel = await import("@/db/models/memberModel")
    rateLimit = await import("@/lib/rateLimit")
    verifyToken = await import("@/lib/verifyToken")
    ;({ POST } = await import("@/app/api/auth/legacy-reset/route"))
  })

  beforeEach(() => rateLimit.resetRateLimits())

  afterAll(async () => {
    for (const id of created) {
      await memberModel.deleteMember(id)
    }
    await db?.pool?.end()
  })

  const call = (body: unknown, ip = "1.1.1.1") =>
    POST(
      new NextRequest("http://test.local/api/auth/legacy-reset", {
        method: "POST",
        headers: { "x-forwarded-for": ip },
        body: JSON.stringify(body),
      })
    )

  const tokenFor = (memberId: string) =>
    verifyToken.encodeMemberToken(memberId, "old_login_reset_password", {
      months: 0,
      days: 3,
      minutes: 0,
    })

  // as on production: unverified address in email_tobe, no consent. the
  // trigger refuses an old_login on insert, so it's off for this one
  async function legacyMember() {
    const n = ++counter
    const oldLogin = `lr${short}${n}`
    const address = `legacy-${short}-${n}@example.test`
    const client = await db.pool.connect()
    let memberId: string
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      const { rows } = await client.query<{ member_id: string }>(
        `INSERT INTO members
                (email_tobe, old_login, pw_hash, first_name, member_status,
                 special_gender)
         VALUES ($1, $2, crypt('old-password', gen_salt('bf')), 'Legacy',
                 'member', true)
         RETURNING member_id::text`,
        [address, oldLogin]
      )
      await client.query("COMMIT")
      memberId = rows[0].member_id
    } catch (error) {
      await client.query("ROLLBACK")
      throw error
    } finally {
      client.release()
    }
    created.push(memberId)
    return { memberId, oldLogin, address, token: tokenFor(memberId) }
  }

  const rowOf = async (memberId: string) =>
    (
      await db.runQuery<{
        email: string | null
        email_tobe: string | null
        old_login: string | null
        gdpr_consent: boolean
        email_verify_hash: string | null
        new_password: boolean
      }>(
        `SELECT email, email_tobe, old_login, gdpr_consent, email_verify_hash
              , pw_hash = crypt('new-password', pw_hash) AS new_password
           FROM members WHERE member_id = $1`,
        [memberId]
      )
    )[0]

  const save = (fixture: { token: string; oldLogin: string }) => ({
    token: fixture.token,
    oldLogin: fixture.oldLogin,
    gdprConsent: true,
    password: "new-password",
  })

  describe("step 1", () => {
    it("accepts the old username, in any case and with spaces", async () => {
      const fixture = await legacyMember()
      const response = await call({
        token: fixture.token,
        oldLogin: ` ${fixture.oldLogin.toUpperCase()} `,
      })
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ nextStep: "password" })
      expect(await rowOf(fixture.memberId)).toMatchObject({
        old_login: fixture.oldLogin,
        gdpr_consent: false,
        email_verify_hash: null,
      })
    })

    it("refuses a wrong username", async () => {
      const fixture = await legacyMember()
      const response = await call({ token: fixture.token, oldLogin: "nope" })
      expect(response.status).toBe(404)
      expect(await response.json()).toEqual({ errors: ["username-not-found"] })
    })

    it("refuses an invalid token", async () => {
      const fixture = await legacyMember()
      const response = await call({ token: "x", oldLogin: fixture.oldLogin })
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({ errors: ["invalid-token"] })
    })

    it("refuses a member token for another purpose", async () => {
      const fixture = await legacyMember()
      const token = verifyToken.encodeMemberToken(
        fixture.memberId,
        "verify_email_request",
        { months: 0, days: 1, minutes: 0 }
      )
      const response = await call({ token, oldLogin: fixture.oldLogin })
      expect(response.status).toBe(400)
    })
  })

  describe("step 2", () => {
    it("verifies the address, sets the password and ends the old login", async () => {
      const fixture = await legacyMember()
      const response = await call(save(fixture))
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ nextState: "success" })
      expect(await rowOf(fixture.memberId)).toEqual({
        email: fixture.address,
        email_tobe: null,
        old_login: null,
        gdpr_consent: true,
        email_verify_hash: null,
        new_password: true,
      })
    })

    it("leaves the link dead afterwards", async () => {
      const fixture = await legacyMember()
      await call(save(fixture))
      const response = await call(save(fixture))
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({ errors: ["invalid-token"] })
    })

    it("repeats the username check", async () => {
      const fixture = await legacyMember()
      const response = await call({ ...save(fixture), oldLogin: "nope" })
      expect(response.status).toBe(404)
      expect((await rowOf(fixture.memberId)).old_login).toBe(fixture.oldLogin)
    })

    it("needs the consent", async () => {
      const fixture = await legacyMember()
      const response = await call({ ...save(fixture), gdprConsent: false })
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({
        errors: ["gdpr-consent-missing"],
      })
      expect((await rowOf(fixture.memberId)).gdpr_consent).toBe(false)
    })

    it("needs 8 characters", async () => {
      const fixture = await legacyMember()
      const response = await call({ ...save(fixture), password: "short" })
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({ errors: ["password-too-short"] })
      expect((await rowOf(fixture.memberId)).old_login).toBe(fixture.oldLogin)
    })
  })

  describe("rate limit", () => {
    it("counts only failures", async () => {
      const fixture = await legacyMember()
      const { limit } = rateLimit.limits.oldLogin.perIp
      for (let i = 0; i < limit + 2; i++) {
        const response = await call({
          token: fixture.token,
          oldLogin: fixture.oldLogin,
        })
        expect(response.status).toBe(200)
      }
    })

    it("stops an ip after its failures, even with the right username", async () => {
      const fixture = await legacyMember()
      const { limit } = rateLimit.limits.oldLogin.perIp
      for (let i = 0; i < limit; i++) {
        await call({ token: fixture.token, oldLogin: "nope" }, "2.2.2.2")
      }
      const response = await call(
        { token: fixture.token, oldLogin: fixture.oldLogin },
        "2.2.2.2"
      )
      expect(response.status).toBe(429)
      expect(await response.json()).toEqual({ errors: ["too-many-requests"] })
    })

    it("stops a member's link after its failures from any ip", async () => {
      const fixture = await legacyMember()
      const { limit } = rateLimit.limits.oldLogin.perMember
      for (let i = 0; i < limit; i++) {
        await call({ token: fixture.token, oldLogin: "nope" }, `3.3.3.${i}`)
      }
      const blocked = await call(
        { token: fixture.token, oldLogin: fixture.oldLogin },
        "4.4.4.4"
      )
      expect(blocked.status).toBe(429)

      const other = await legacyMember()
      const allowed = await call(
        { token: other.token, oldLogin: other.oldLogin },
        "4.4.4.4"
      )
      expect(allowed.status).toBe(200)
    })
  })
})
