import { beforeEach, describe, expect, it } from "@jest/globals"
import {
  clientIp,
  ipKey,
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

describe("ipKey", () => {
  it("keeps ipv4 as it is", () => {
    expect(ipKey("1.2.3.4")).toBe("1.2.3.4")
  })

  it("reduces ipv6 to its /64", () => {
    expect(ipKey("2001:db8:a:b:1:2:3:4")).toBe("2001:0db8:000a:000b::/64")
    expect(ipKey("2001:DB8::1")).toBe("2001:0db8:0000:0000::/64")
    expect(ipKey("::1")).toBe("0000:0000:0000:0000::/64")
    expect(ipKey("fe80::1%eth0")).toBe("fe80:0000:0000:0000::/64")
  })

  it("takes ipv4 written as ipv6 as ipv4", () => {
    expect(ipKey("::ffff:1.2.3.4")).toBe("1.2.3.4")
  })

  it("leaves unparsable addresses as they are", () => {
    expect(ipKey("1::2::3")).toBe("1::2::3")
    expect(ipKey("1:2:3")).toBe("1:2:3")
    expect(ipKey("1:2:3:4:5:6:7:8::")).toBe("1:2:3:4:5:6:7:8::")
    expect(ipKey("2001:db8::xyz")).toBe("2001:db8::xyz")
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

  it("counts an ipv6 /64 as one visitor", () => {
    const { limit } = limits.feedback.perIp
    for (let i = 0; i < limit; i++) {
      isRateLimited(fromIp(`2001:db8:1:2::${i + 1}`), "feedback")
    }
    expect(isRateLimited(fromIp("2001:db8:1:2:ffff::9"), "feedback")).toBe(true)
    expect(isRateLimited(fromIp("2001:db8:1:3::1"), "feedback")).toBe(false)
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
