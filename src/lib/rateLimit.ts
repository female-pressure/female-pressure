// in memory: the app runs as one node process, and a restart only resets the counts

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE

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
  oldLogin: { perIp: { limit: 5, windowMs: HOUR } },
  join: { perIp: { limit: 10, windowMs: HOUR } },
  feedback: { perIp: { limit: 5, windowMs: HOUR } },
} satisfies Record<string, { perIp: Rule; perEmail?: Rule }>

type LimitName = keyof typeof limits

const requests = new Map<string, number[]>()
const MAX_KEYS = 10_000

// drops keys with nothing left inside the longest window
function sweep(now: number) {
  for (const [key, times] of requests) {
    if (times.every((time) => time <= now - HOUR)) {
      requests.delete(key)
    }
  }
}

// true if allowed, and then counted; refused requests aren't counted
function allowRequest(key: string, rule: Rule, now = Date.now()) {
  if (requests.size > MAX_KEYS) {
    sweep(now)
  }
  const recent = (requests.get(key) ?? []).filter(
    (time) => time > now - rule.windowMs
  )
  if (recent.length >= rule.limit) {
    requests.set(key, recent)
    return false
  }
  recent.push(now)
  requests.set(key, recent)
  return true
}

// apache's mod_proxy appends the client address, so the last entry is the
// real one; earlier entries come from the client and can be faked
function clientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")
  const ip = forwarded?.split(",").at(-1)?.trim()
  return ip || null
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
  const rules: { perIp: Rule; perEmail?: Rule } = limits[name]
  if (!allowRequest(`${name}:ip:${ip}`, rules.perIp, now)) {
    return true
  }
  if (rules.perEmail && email) {
    const address = email.trim().toLowerCase()
    return !allowRequest(`${name}:email:${address}`, rules.perEmail, now)
  }
  return false
}

function resetRateLimits() {
  requests.clear()
}

export { clientIp, isRateLimited, limits, resetRateLimits }
