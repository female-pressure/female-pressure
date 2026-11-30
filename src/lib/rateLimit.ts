// in memory: the app runs as one node process, and a restart only resets the counts

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

interface Rule {
  limit: number
  windowMs: number
}

const limits = {
  login: {
    perIp: { limit: 10, windowMs: 15 * MINUTE },
    perEmail: { limit: 5, windowMs: 15 * MINUTE },
  },
  reset: {
    perIp: { limit: 5, windowMs: HOUR },
    perEmail: { limit: 3, windowMs: HOUR },
  },
  // failed old username checks only (countFailure)
  oldLogin: {
    perIp: { limit: 10, windowMs: HOUR },
    perMember: { limit: 10, windowMs: DAY },
  },
  join: { perIp: { limit: 10, windowMs: HOUR } },
  feedback: { perIp: { limit: 5, windowMs: HOUR } },
} satisfies Record<string, { perIp: Rule; perEmail?: Rule; perMember?: Rule }>

type LimitName = keyof typeof limits

const longestWindow = Math.max(
  ...Object.values(limits).flatMap((rules) =>
    Object.values(rules).map((rule: Rule) => rule.windowMs)
  )
)

const requests = new Map<string, number[]>()
const MAX_KEYS = 10_000

// drops keys with nothing left inside the longest window
function sweep(now: number) {
  for (const [key, times] of requests) {
    if (times.every((time) => time <= now - longestWindow)) {
      requests.delete(key)
    }
  }
}

function recentTimes(key: string, rule: Rule, now: number) {
  const recent = (requests.get(key) ?? []).filter(
    (time) => time > now - rule.windowMs
  )
  requests.set(key, recent)
  return recent
}

// true if allowed, and then counted; refused requests aren't counted
function allowRequest(key: string, rule: Rule, now = Date.now()) {
  if (requests.size > MAX_KEYS) {
    sweep(now)
  }
  const recent = recentTimes(key, rule, now)
  if (recent.length >= rule.limit) {
    return false
  }
  recent.push(now)
  return true
}

// apache's mod_proxy appends the client address, so the last entry is the
// real one; earlier entries come from the client and can be faked
function clientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")
  const ip = forwarded?.split(",").at(-1)?.trim()
  return ip || null
}

// one connection usually gets a whole ipv6 /64, so that's what is counted;
// ipv4 and anything unparsable stay as they are
function ipKey(ip: string) {
  const address = ip.toLowerCase().split("%")[0]
  if (!address.includes(":")) {
    return address
  }
  const mapped = address.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
  if (mapped) {
    return mapped[1]
  }
  const halves = address.split("::")
  if (halves.length > 2) {
    return address
  }
  const left = halves[0] ? halves[0].split(":") : []
  const right = halves[1] ? halves[1].split(":") : []
  const shortened = halves.length === 2
  const missing = 8 - left.length - right.length
  if (shortened ? missing < 1 : missing !== 0) {
    return address
  }
  const groups = [
    ...left,
    ...Array(shortened ? missing : 0).fill("0"),
    ...right,
  ]
  if (!groups.every((group) => /^[0-9a-f]{1,4}$/.test(group))) {
    return address
  }
  return `${groups
    .slice(0, 4)
    .map((group) => group.padStart(4, "0"))
    .join(":")}::/64`
}

// RATE_LIMIT_OFF: the e2e build, which logs in more often from one address than
// the limits allow. next.js fills in x-forwarded-for when no proxy did, so the
// header alone doesn't tell
function isRateLimited(
  headers: Headers,
  name: LimitName,
  email?: string,
  now = Date.now()
) {
  if (process.env.RATE_LIMIT_OFF === "1") {
    return false
  }
  const ip = clientIp(headers)
  if (!ip) {
    return false
  }
  const key = ipKey(ip)
  const rules: { perIp: Rule; perEmail?: Rule } = limits[name]
  if (!allowRequest(`${name}:ip:${key}`, rules.perIp, now)) {
    return true
  }
  if (rules.perEmail && email) {
    const address = email.trim().toLowerCase()
    return !allowRequest(`${name}:email:${address}`, rules.perEmail, now)
  }
  return false
}

// for limits on failures: checking counts nothing, countFailure does
function failureKeys(headers: Headers, name: LimitName, memberId: string) {
  const rules: { perIp: Rule; perMember?: Rule } = limits[name]
  const ip = clientIp(headers)
  const keys: [string, Rule][] = []
  if (ip) {
    keys.push([`${name}:ip:${ipKey(ip)}`, rules.perIp])
  }
  if (rules.perMember) {
    keys.push([`${name}:member:${memberId}`, rules.perMember])
  }
  return keys
}

function isFailureLimited(
  headers: Headers,
  name: LimitName,
  memberId: string,
  now = Date.now()
) {
  if (process.env.RATE_LIMIT_OFF === "1") {
    return false
  }
  return failureKeys(headers, name, memberId).some(
    ([key, rule]) => recentTimes(key, rule, now).length >= rule.limit
  )
}

function countFailure(
  headers: Headers,
  name: LimitName,
  memberId: string,
  now = Date.now()
) {
  if (requests.size > MAX_KEYS) {
    sweep(now)
  }
  for (const [key, rule] of failureKeys(headers, name, memberId)) {
    recentTimes(key, rule, now).push(now)
  }
}

function resetRateLimits() {
  requests.clear()
}

export {
  clientIp,
  countFailure,
  ipKey,
  isFailureLimited,
  isRateLimited,
  limits,
  resetRateLimits,
}
