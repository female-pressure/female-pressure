/**
 * @jest-environment node
 */
import { beforeEach, describe, expect, it, jest } from "@jest/globals"
import { NextRequest } from "next/server"
import { isRateLimited, limits, resetRateLimits } from "@/lib/rateLimit"
import { tooManyAttemptsError } from "@/lib/validation/errorMessages"

// better-auth is ESM-only and doesn't load in jest; the limit answers before it
jest.mock("@/lib/better-auth", () => ({
  auth: { api: { signInFp: jest.fn() } },
}))

// the old-username route loads crypto.ts, which needs it
process.env.APP_SECRET_KEY ??= "test-secret"

const ip = "1.1.1.1"

function request(path: string, body: unknown) {
  return new NextRequest(`http://test.local${path}`, {
    method: "POST",
    headers: { "x-forwarded-for": ip },
    body: JSON.stringify(body),
  })
}

function useUp(name: keyof typeof limits) {
  for (let i = 0; i < limits[name].perIp.limit; i++) {
    isRateLimited(new Headers({ "x-forwarded-for": ip }), name)
  }
}

describe("rate limited routes", () => {
  beforeEach(resetRateLimits)

  it("login answers 429 over the limit", async () => {
    const { POST } = await import("@/app/api/auth/login/route")
    useUp("login")
    const response = await POST(
      request("/api/auth/login", { email: "a@example.test", password: "x" })
    )
    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ error: tooManyAttemptsError })
  })

  it("feedback answers 429 over the limit", async () => {
    const { POST } = await import("@/app/api/feedback/route")
    useUp("feedback")
    const response = await POST(request("/api/feedback", {}))
    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ error: tooManyAttemptsError })
  })

  it("the old-username step answers 429 over the limit", async () => {
    const { POST } =
      await import("@/app/api/auth/old-login-reset-password-request/route")
    useUp("oldLogin")
    const response = await POST(
      request("/api/auth/old-login-reset-password-request", {
        oldLogin: "x",
        token: "x",
      })
    )
    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ errors: ["too-many-requests"] })
  })
})
