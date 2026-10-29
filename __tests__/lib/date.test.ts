import { describe, expect, it } from "@jest/globals"
import { isoDateFormat } from "@/lib/date"

describe("isoDateFormat", () => {
  it("formats a fixed date as YYYY-MM-DD", () => {
    expect(isoDateFormat(new Date("2024-03-05T12:34:56Z"))).toBe("2024-03-05")
  })

  it("pads single-digit months and days", () => {
    expect(isoDateFormat(new Date("2024-01-02T00:00:00Z"))).toBe("2024-01-02")
  })

  it("uses the UTC date, not the local date", () => {
    // 23:30 UTC on Dec 31st is still Dec 31st in UTC even though it could be
    // Jan 1st in a positive-offset local timezone.
    expect(isoDateFormat(new Date("2023-12-31T23:30:00Z"))).toBe("2023-12-31")
  })
})
