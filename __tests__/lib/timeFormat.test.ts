import { describe, expect, it } from "@jest/globals"
import { formatDate, formatDuration } from "@/lib/timeFormat"

describe("formatDate", () => {
  it("formats a fixed date as YYYY-MM-DD using UTC fields", () => {
    expect(formatDate(new Date("2024-03-05T12:34:56Z"))).toBe("2024-03-05")
  })

  it("pads single-digit month and day", () => {
    expect(formatDate(new Date("2024-01-02T00:00:00Z"))).toBe("2024-01-02")
  })

  it("returns '-' for null", () => {
    expect(formatDate(null)).toBe("-")
  })
})

describe("formatDuration", () => {
  it("formats a single month", () => {
    expect(formatDuration({ months: 1, days: 0, minutes: 0 })).toBe("1 month")
  })

  it("pluralizes multiple months", () => {
    expect(formatDuration({ months: 3, days: 0, minutes: 0 })).toBe("3 months")
  })

  it("falls back to days when months is 0", () => {
    expect(formatDuration({ months: 0, days: 1, minutes: 0 })).toBe("1 day")
  })

  it("pluralizes multiple days", () => {
    expect(formatDuration({ months: 0, days: 14, minutes: 0 })).toBe("14 days")
  })

  it("falls back to minutes when months and days are 0", () => {
    expect(formatDuration({ months: 0, days: 0, minutes: 30 })).toBe(
      "30 minutes"
    )
  })

  it("uses singular minute for 1", () => {
    expect(formatDuration({ months: 0, days: 0, minutes: 1 })).toBe("1 minute")
  })

  it("prefers months over days and minutes when all are set", () => {
    expect(formatDuration({ months: 2, days: 5, minutes: 10 })).toBe("2 months")
  })
})
