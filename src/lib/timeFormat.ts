import type { CatalogInterval } from "@/interfaces/models/maxCatalog"

export const formatDate = (date: Date | null): string => {
  if (!date) {
    return "-"
  }
  const d = new Date(date)
  const year = d.getUTCFullYear()
  const month = String(d.getUTCMonth() + 1).padStart(2, "0")
  const day = String(d.getUTCDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

const unit = (n: number, name: string): string =>
  `${n} ${name}${n !== 1 ? "s" : ""}`

// in the unit it was entered in, "24 hours" as hours; full weeks as weeks
export function formatDuration(interval: CatalogInterval): string {
  if (interval.months) {
    return unit(interval.months, "month")
  }
  // postgres stores weeks as days
  if (interval.days && !interval.minutes) {
    return interval.days % 7 === 0
      ? unit(interval.days / 7, "week")
      : unit(interval.days, "day")
  }
  const minutes = interval.days * 1440 + interval.minutes
  if (minutes % 60 === 0) {
    return unit(minutes / 60, "hour")
  }
  return unit(minutes, "minute")
}

// rounded down, so it never promises more time than is left
export function formatTimeLeft(seconds: number): string {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor(seconds / 60)
  if (days > 0) {
    return hours > 0
      ? `${unit(days, "day")} and ${unit(hours, "hour")}`
      : unit(days, "day")
  }
  if (hours > 0) {
    return unit(hours, "hour")
  }
  if (minutes > 0) {
    return unit(minutes, "minute")
  }
  return "less than a minute"
}
