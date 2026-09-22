/*
 * node-server.sh dates its lines with "+%F_%T" and ~/cron/prune-logs.sh prunes
 * by a date at the start of a line, so everything here uses the same format.
 */
function timestamp(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  return `${date}_${time}`
}

/**
 * A dated server-side error in node-server.log. Only the first line carries the
 * date, which is all the prune needs — it keeps everything from the first
 * in-window date on, so a stack trace stays with it.
 *
 * Not for browser code: the date would be the visitor's clock and the output
 * never reaches the log.
 */
export function logError(...args: Parameters<typeof console.error>) {
  // eslint-disable-next-line no-console
  console.error(timestamp(), ...args)
}
