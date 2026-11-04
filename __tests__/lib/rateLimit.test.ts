import { beforeEach, describe, expect, it } from "@jest/globals"
import {
  clientIp,
  isRateLimited,
  limits,
  resetRateLimits,
} from "@/lib/rateLimit"

const fromIp = (ip: string) => new Headers({ "x-forwarded-for": ip })

describe("clientIp", () => {
  it("takes the last entry of x-forwarded-for", () => {
    expect(clientIp(fromIp("1.1.1.1, 2.2.2.2"))).toBe("2.2.2.2")
  })

  it("returns null without the header", () => {
    expect(clientIp(new Headers())).toBeNull()
  })
})

describe("isRateLimited", () => {
  beforeEach(resetRateLimits)

  it("allows up to the limit, then refuses", () => {
    const { limit } = limits.feedback.perIp
    for (let i = 0; i < limit; i++) {
      expect(isRateLimited(fromIp("1.1.1.1"), "feedback")).toBe(false)
    }
    expect(isRateLimited(fromIp("1.1.1.1"), "feedback")).toBe(true)
  })

  it("allows again once the window has passed", () => {
    const { limit, windowMs } = limits.feedback.perIp
    const start = 1_000_000
    for (let i = 0; i < limit; i++) {
      isRateLimited(fromIp("1.1.1.1"), "feedback", undefined, start)
    }
    expect(
      isRateLimited(fromIp("1.1.1.1"), "feedback", undefined, start + 1)
    ).toBe(true)
    expect(
      isRateLimited(
        fromIp("1.1.1.1"),
        "feedback",
        undefined,
        start + windowMs + 1
      )
    ).toBe(false)
  })

  it("counts each ip and each form separately", () => {
    const { limit } = limits.feedback.perIp
    for (let i = 0; i < limit; i++) {
      isRateLimited(fromIp("1.1.1.1"), "feedback")
    }
    expect(isRateLimited(fromIp("2.2.2.2"), "feedback")).toBe(false)
    expect(isRateLimited(fromIp("1.1.1.1"), "join")).toBe(false)
  })

  it("ignores faked earlier entries", () => {
    const { limit } = limits.feedback.perIp
    for (let i = 0; i < limit; i++) {
      isRateLimited(fromIp(`9.9.9.${i}, 1.1.1.1`), "feedback")
    }
    expect(isRateLimited(fromIp("8.8.8.8, 1.1.1.1"), "feedback")).toBe(true)
  })

  it("limits an address across ips, case-insensitively", () => {
    const { limit } = limits.login.perEmail
    for (let i = 0; i < limit; i++) {
      expect(
        isRateLimited(fromIp(`1.1.1.${i}`), "login", "Someone@example.test")
      ).toBe(false)
    }
    expect(
      isRateLimited(fromIp("2.2.2.2"), "login", " someone@example.test ")
    ).toBe(true)
    expect(
      isRateLimited(fromIp("2.2.2.2"), "login", "other@example.test")
    ).toBe(false)
  })

  it("limits nothing with RATE_LIMIT_OFF", () => {
    process.env.RATE_LIMIT_OFF = "1"
    try {
      for (let i = 0; i < 20; i++) {
        expect(isRateLimited(fromIp("1.1.1.1"), "feedback")).toBe(false)
      }
    } finally {
      delete process.env.RATE_LIMIT_OFF
    }
  })

  it("limits nothing without the header", () => {
    for (let i = 0; i < 20; i++) {
      expect(isRateLimited(new Headers(), "feedback")).toBe(false)
    }
  })
})
