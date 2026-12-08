/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { createLinkToken, linkFor, newLinkSecret } from "@/lib/linkToken"
import { NextRequest } from "next/server"
import { anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// The logout route (POST /api/auth/logout) calls `auth()` first, to check
// the caller is signed in. `auth()` reads cookies via next/headers'
// `headers()`, which throws when invoked outside a real Next request scope —
// exactly the situation here, calling the exported handler directly in Jest.
// So `@/lib/auth-server` is mocked (matching every other suite in this
// directory) purely to satisfy that initial gate.
jest.mock("@/lib/auth-server", () => ({
  auth: jest.fn(),
}))

// Both login and logout also go through `@/lib/better-auth`'s `auth.api.*`
// (the fp-auth plugin's sign-in/sign-out endpoints). `@/lib/better-auth`
// statically imports the `better-auth` package, which ships ESM-only
// `.mjs` builds — this repo's Jest config (untouched by this task, out of
// its scope) has no transform for node_modules, so requiring the real
// package throws "Cannot use import statement outside a module" the moment
// anything pulls it in.
//
// To still exercise the *route's own* logic for real (status codes, the
// redirectTo branch, Set-Cookie forwarding, AuthenticationFailure handling)
// and the *real* DB effects (password check, session row created/deleted),
// this mocks only the `better-auth` engine adapter itself, implementing
// `signInFp`/`signOutFp` as thin wrappers around the same underlying model
// functions the real fp-auth plugin (src/lib/auth-plugin.ts) calls —
// `login`/`AuthenticationFailure` from authModel and
// `createSession`/`deleteSession` from sessionModel. Nothing about
// credential checking or session persistence is faked; only the unloadable
// better-auth wrapper is swapped for an equivalent adapter.
jest.mock("@/lib/better-auth", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { login, AuthenticationFailure } = require("@/db/models/authModel")
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { createSession, deleteSession } = require("@/db/models/sessionModel")

  return {
    auth: {
      api: {
        signInFp: async ({
          body,
        }: {
          body: { email: string; password: string }
        }) => {
          const user = await login(body.email, body.password)
          if (!user) {
            throw new AuthenticationFailure("invalid credentials")
          }
          if (!user.emailVerified) {
            return new Response(
              JSON.stringify({
                token: null,
                user: null,
                redirectTo: "/member/verify-email/fake-token",
              }),
              { headers: { "content-type": "application/json" } }
            )
          }
          const token = await createSession(String(user.memberId))
          const headers = new Headers()
          headers.append(
            "Set-Cookie",
            `fp-session=${token}; Path=/; HttpOnly; SameSite=Lax`
          )
          return new Response(
            JSON.stringify({
              token,
              user: {
                id: user.memberId,
                email: body.email,
                slug: user.slug,
                role: user.role,
              },
            }),
            { headers }
          )
        },
        signOutFp: async ({ headers }: { headers: Headers }) => {
          const cookieHeader = headers?.get?.("cookie") ?? ""
          const match = /fp-session=([^;]+)/.exec(cookieHeader)
          if (match) {
            await deleteSession(match[1])
          }
          const outHeaders = new Headers()
          outHeaders.append(
            "Set-Cookie",
            "fp-session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
          )
          return new Response(JSON.stringify({ success: true }), {
            headers: outHeaders,
          })
        },
      },
    },
  }
})

function loginRequest(email: string, password: string) {
  return new NextRequest("http://test.local/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  })
}

function logoutRequest(cookie?: string) {
  return new NextRequest("http://test.local/api/auth/logout", {
    method: "POST",
    headers: cookie ? { cookie } : undefined,
  })
}

function extractSessionToken(response: Response): string {
  const cookies = response.headers.getSetCookie()
  const sessionCookie = cookies.find((c) => c.startsWith("fp-session="))
  if (!sessionCookie) {
    throw new Error(`no fp-session cookie in Set-Cookie headers: ${cookies}`)
  }
  return sessionCookie.split(";")[0].split("=")[1]
}

dbTests("POST /api/auth/login and /api/auth/logout", () => {
  let db: typeof import("@/db/db")
  let sessionModel: typeof import("@/db/models/sessionModel")
  let authModel: typeof import("@/db/models/authModel")
  let memberApplicationModel: typeof import("@/db/models/memberApplicationModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let loginPOST: typeof import("@/app/api/auth/login/route").POST
  let logoutPOST: typeof import("@/app/api/auth/logout/route").POST
  let auth: AuthMock

  // Fixture for the "wrong password" case: login() checks credentials
  // before the fp-auth plugin ever looks at emailVerified, so any seeded
  // account with a password works here.
  let unverifiedEmail: string

  // Fixture for the two tests that need a real signed-in session (cookie
  // set, session row created): every seeded member but the browser tests'
  // two personas has `email_verified IS NULL`, so the
  // real fp-auth plugin would take its "redirect to verify-email" branch
  // for all of them, never reaching session creation. Rather than mutate a
  // shared seeded row's email_verified (blocked anyway by the
  // update_members trigger unless done through the app's own verify-email
  // flow), this creates one throwaway, fully verified member via the same
  // application -> verify -> approve -> setupMemberProfile chain
  // __tests__/db/memberModel.test.ts uses, and deletes it afterward.
  let verifiedEmail: string
  let verifiedPassword: string
  let verifiedMemberId: string

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  async function createVerifiedMember(): Promise<{
    memberId: string
    email: string
    password: string
  }> {
    const suffix = uniqueSuffix()
    const workfieldRows = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
     ORDER BY name LIMIT 1`,
      []
    )
    const geoRows = await db.runQuery<{ geo_id: number }>(
      `SELECT geo_id FROM geo.geo_v ORDER BY geo_id LIMIT 1`,
      []
    )
    const workfield = workfieldRows[0].name
    const geoId = String(geoRows[0].geo_id)
    const email = `auth-test-${suffix}@example.test`
    const linkSecret = newLinkSecret()
    const password = "Sup3rSecret!1"

    const created = await memberApplicationModel.createMemberApplication(
      {
        email,
        firstName: "Auth",
        lastName: "Test",
        artistName: "",
        website: `https://example.test/${suffix}`,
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
      throw new Error(
        `fixture: failed to create applicant: ${created.error
          .map((e) => e.message)
          .join("; ")}`
      )
    }
    const memberId = created.value
    await authModel.redeemVerifyEmailHash(linkFor(linkSecret, memberId))
    const approved = await memberApplicationModel.approveMemberApplication(
      String(memberId),
      createLinkToken(String(memberId)).hash
    )
    if (!approved) {
      throw new Error("fixture: failed to approve applicant")
    }

    const result = await memberModel.setupMemberProfile(String(memberId), {
      firstName: "Auth",
      lastName: "Test",
      nickname: null,
      displayName: `Auth Test ${suffix}`,
      password,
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
    return { memberId: String(memberId), email, password }
  }

  beforeAll(async () => {
    db = await import("@/db/db")
    sessionModel = await import("@/db/models/sessionModel")
    authModel = await import("@/db/models/authModel")
    memberApplicationModel = await import("@/db/models/memberApplicationModel")
    memberModel = await import("@/db/models/memberModel")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ POST: loginPOST } = await import("@/app/api/auth/login/route"))
    ;({ POST: logoutPOST } = await import("@/app/api/auth/logout/route"))

    const rows = await db.runQuery<{ email: string }>(
      `SELECT email FROM members
        WHERE member_status > 'approved' AND pw_hash IS NOT NULL
          AND email_verified IS NULL
     ORDER BY member_id LIMIT 1`,
      []
    )
    unverifiedEmail = rows[0].email

    const verified = await createVerifiedMember()
    verifiedMemberId = verified.memberId
    verifiedEmail = verified.email
    verifiedPassword = verified.password
  })

  afterAll(async () => {
    if (verifiedMemberId) {
      await memberModel.deleteMember(verifiedMemberId)
    }
    await db?.pool?.end()
  })

  it("logs a seeded member in and sets the fp-session cookie", async () => {
    const response = await loginPOST(
      loginRequest(verifiedEmail, verifiedPassword)
    )
    expect(response.status).toBe(200)
    const body = await response.json()
    expect(body.result.user.email).toBe(verifiedEmail)
    expect(body.result.token).toEqual(expect.any(String))

    const token = extractSessionToken(response)
    try {
      const dbSession = await sessionModel.getSessionByToken(token)
      expect(dbSession).not.toBeNull()
      expect(dbSession?.member_id).toBe(Number(verifiedMemberId))
    } finally {
      await sessionModel.deleteSession(token)
    }
  })

  it("rejects a wrong password", async () => {
    const response = await loginPOST(
      loginRequest(unverifiedEmail, "wrong-password")
    )
    expect(response.status).toBe(401)
    const body = await response.json()
    expect(body.error).toBeDefined()
  })

  it("rejects logout for an unauthenticated caller", async () => {
    auth.mockResolvedValue(anonymous)
    const response = await logoutPOST(logoutRequest())
    expect(response.status).toBe(401)
    const body = await response.json()
    expect(body).toEqual({ success: false, error: "not authenticated" })
  })

  it("logs out, deleting the session row and clearing the cookie", async () => {
    const loginResponse = await loginPOST(
      loginRequest(verifiedEmail, verifiedPassword)
    )
    const token = extractSessionToken(loginResponse)
    expect(await sessionModel.getSessionByToken(token)).not.toBeNull()

    try {
      auth.mockResolvedValue(member({ memberId: verifiedMemberId }))
      const logoutResponse = await logoutPOST(
        logoutRequest(`fp-session=${token}`)
      )
      expect(logoutResponse.status).toBe(200)
      await expect(logoutResponse.json()).resolves.toEqual({ success: true })

      const clearedCookie = logoutResponse.headers
        .getSetCookie()
        .find((c) => c.startsWith("fp-session="))
      expect(clearedCookie).toMatch(/fp-session=;/)

      // The deletion itself is the cleanup: the session row this test
      // created via login no longer exists once logout succeeds.
      expect(await sessionModel.getSessionByToken(token)).toBeNull()
    } finally {
      // Best-effort safety net: if an assertion above throws before logout
      // completes, don't leave an orphaned session row behind.
      await sessionModel.deleteSession(token)
    }
  })
})
