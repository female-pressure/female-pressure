/*
 * node-server.sh dates its own lines with date "+%F_%T", and
 * ~/cron/prune-logs.sh prunes node-server.log per entry by reading a date at
 * the start of a line. Everything logged here uses the same format, so the log
 * stays one stream and the prune keeps working unchanged.
 */
function timestamp(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  return `${date}_${time}`
}

/**
 * Log a server-side error to node-server.log, timestamped. Only the first line
 * carries the date, which is all the prune needs: it keeps everything from the
 * first in-window date onwards, so the remaining lines of a stack trace are
 * kept with it and stay readable.
 *
 * Not for browser code — the date would be the visitor's clock and the output
 * never reaches the node log.
 */
export function logError(...args: Parameters<typeof console.error>) {
  // eslint-disable-next-line no-console
  console.error(timestamp(), ...args)
}
