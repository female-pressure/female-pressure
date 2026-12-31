import { describe, expect, it } from "@jest/globals"
import { formatDate, formatDuration, formatTimeLeft } from "@/lib/timeFormat"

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
    expect(formatDuration({ months: 0, days: 5, minutes: 0 })).toBe("5 days")
  })

  it("shows full weeks as weeks", () => {
    expect(formatDuration({ months: 0, days: 7, minutes: 0 })).toBe("1 week")
    expect(formatDuration({ months: 0, days: 42, minutes: 0 })).toBe("6 weeks")
  })

  it("falls back to minutes when months and days are 0", () => {
    expect(formatDuration({ months: 0, days: 0, minutes: 30 })).toBe(
      "30 minutes"
    )
  })

  it("uses singular minute for 1", () => {
    expect(formatDuration({ months: 0, days: 0, minutes: 1 })).toBe("1 minute")
  })

  it("shows whole hours as hours", () => {
    expect(formatDuration({ months: 0, days: 0, minutes: 1440 })).toBe(
      "24 hours"
    )
    expect(formatDuration({ months: 0, days: 0, minutes: 60 })).toBe("1 hour")
  })

  it("adds days and minutes when both are set", () => {
    expect(formatDuration({ months: 0, days: 1, minutes: 120 })).toBe(
      "26 hours"
    )
  })

  it("prefers months over days and minutes when all are set", () => {
    expect(formatDuration({ months: 2, days: 5, minutes: 10 })).toBe("2 months")
  })
})

describe("formatTimeLeft", () => {
  const MINUTE = 60
  const HOUR = 60 * MINUTE
  const DAY = 24 * HOUR

  it("gives days and hours", () => {
    expect(formatTimeLeft(2 * DAY + 5 * HOUR + 59 * MINUTE)).toBe(
      "2 days and 5 hours"
    )
    expect(formatTimeLeft(DAY + HOUR)).toBe("1 day and 1 hour")
  })

  it("leaves out zero hours", () => {
    expect(formatTimeLeft(DAY + 59 * MINUTE)).toBe("1 day")
  })

  it("gives hours under a day, minutes under an hour", () => {
    expect(formatTimeLeft(5 * HOUR + 59 * MINUTE)).toBe("5 hours")
    expect(formatTimeLeft(HOUR)).toBe("1 hour")
    expect(formatTimeLeft(40 * MINUTE + 59)).toBe("40 minutes")
    expect(formatTimeLeft(MINUTE)).toBe("1 minute")
  })

  it("says less than a minute below that", () => {
    expect(formatTimeLeft(59)).toBe("less than a minute")
  })
})
