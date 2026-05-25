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

export function formatDuration(minutes: number): string {
  if (minutes % (60 * 24) === 0) {
    const days = minutes / (60 * 24)
    return `${days} day${days !== 1 ? "s" : ""}`
  }
  if (minutes > 60 && minutes % 60 === 0) {
    const hours = minutes / 60
    return `${hours} hour${hours !== 1 ? "s" : ""}`
  }
  return `${minutes} minute${minutes !== 1 ? "s" : ""}`
}
