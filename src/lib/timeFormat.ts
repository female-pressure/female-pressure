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

export function formatDuration(interval: CatalogInterval): string {
  if (interval.months) {
    return unit(interval.months, "month")
  }
  if (interval.days) {
    return unit(interval.days, "day")
  }
  return unit(interval.minutes, "minute")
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
