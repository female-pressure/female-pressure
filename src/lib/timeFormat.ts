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

export function formatDuration(interval: CatalogInterval): string {
  const unit = (n: number, name: string): string =>
    `${n} ${name}${n !== 1 ? "s" : ""}`
  if (interval.months) {
    return unit(interval.months, "month")
  }
  if (interval.days) {
    return unit(interval.days, "day")
  }
  return unit(interval.minutes, "minute")
}
