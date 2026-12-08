// shared by the internal routes account-links.sh calls
import { timingSafeEqual } from "crypto"
import { appendFile, stat } from "fs/promises"
import { isAbsolute } from "path"

import { logError } from "@/lib/log"

// Compares in constant time. Differing lengths short-circuit, which leaks the
// length of a random 32-byte secret and nothing else.
function secretMatches(given: string | null): boolean {
  const expected = process.env.MAINTENANCE_SECRET
  if (!expected || !given) {
    return false
  }
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

// Appends to the calling script's log if the path is absolute and the file exists.
async function noteInMaintenanceLog(logPath: unknown, line: string) {
  if (typeof logPath !== "string" || !isAbsolute(logPath)) {
    return
  }
  try {
    if ((await stat(logPath)).isFile()) {
      await appendFile(logPath, `${line}\n`)
    }
  } catch (e) {
    logError(e)
  }
}

// the script names the member by id only
const isMemberId = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value > 0

export { isMemberId, noteInMaintenanceLog, secretMatches }
