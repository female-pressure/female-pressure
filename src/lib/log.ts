// node-server.sh dates lines with "+%F_%T" and prune-logs.sh prunes by a
// leading date, so this matches
function timestamp(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  return `${date}_${time}`
}

/**
 * only the first line is dated: the prune keeps everything from the first
 * in-window date on, so a stack trace stays. server only: in a browser the date
 * is the visitor's clock and nothing reaches the log
 */
export function logError(...args: Parameters<typeof console.error>) {
  // eslint-disable-next-line no-console
  console.error(timestamp(), ...args)
}
