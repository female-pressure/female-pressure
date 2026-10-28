import type { Judgement } from "./rule.ts"

// 200 alive, 404 or 400 dead. anything else, a refusal included, concludes
// nothing: rule C2. the status is the evidence, since an api-decided link
// keeps no http status of its own
export const byStatus = (status: number): Judgement => ({
  result:
    status === 200 ? "alive" : status === 404 || status === 400 ? "dead" : null,
  evidence: String(status),
})

export const refusals = [401, 403, 406, 429, 999]

// a site down for the moment: maintenance or overload, mostly at night
// [2026-10-28: three sites 502/503 at 01:00, 200 the same day]
export const outages = [502, 503, 504]

export const isOutage = (status: number | null) =>
  status !== null && outages.includes(status)

// a site that declined to answer, was down, or no answer at all: rule C2
export const isRefusal = (status: number | null) =>
  status !== null &&
  (refusals.includes(status) || isOutage(status) || status >= 800)
