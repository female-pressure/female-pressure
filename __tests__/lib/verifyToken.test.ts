import { beforeAll, describe, expect, it } from "@jest/globals"

import { createLinkToken } from "@/lib/linkToken"

// crypto.ts reads it at module load
process.env.APP_SECRET_KEY = "test-secret"

let verifyToken: typeof import("@/lib/verifyToken")

beforeAll(async () => {
  verifyToken = await import("@/lib/verifyToken")
})

const oneHour = { months: 0, days: 0, minutes: 60 }

describe("encodeMemberToken / decodeMemberToken", () => {
  it("returns the member id for the same purpose", () => {
    const token = verifyToken.encodeMemberToken(
      42,
      "old_login_reset_password",
      oneHour
    )
    expect(
      verifyToken.decodeMemberToken(token, "old_login_reset_password")
    ).toBe("42")
  })

  it("is 50 url-safe characters", () => {
    const token = verifyToken.encodeMemberToken(
      "42",
      "verify_email_request",
      oneHour
    )
    expect(token).toMatch(/^[A-Za-z0-9_-]{50}$/)
  })

  it("refuses another purpose", () => {
    const token = verifyToken.encodeMemberToken(
      "42",
      "old_login_reset_password",
      oneHour
    )
    expect(
      verifyToken.decodeMemberToken(token, "verify_email_request")
    ).toBeNull()
  })

  it("refuses an expired token", () => {
    const token = verifyToken.encodeMemberToken("42", "verify_email_request", {
      months: 0,
      days: 0,
      minutes: -1,
    })
    expect(
      verifyToken.decodeMemberToken(token, "verify_email_request")
    ).toBeNull()
  })

  it("refuses a tampered token", () => {
    const token = verifyToken.encodeMemberToken(
      "42",
      "verify_email_request",
      oneHour
    )
    const tampered = token.slice(0, -2) + (token.endsWith("A") ? "BB" : "AA")
    expect(
      verifyToken.decodeMemberToken(tampered, "verify_email_request")
    ).toBeNull()
  })

  it("refuses a link token", () => {
    expect(
      verifyToken.decodeMemberToken(
        createLinkToken(1).link,
        "verify_email_request"
      )
    ).toBeNull()
  })

  it("refuses garbage", () => {
    expect(
      verifyToken.decodeMemberToken("x", "verify_email_request")
    ).toBeNull()
  })
})
