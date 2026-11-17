import type { Hop, Judgement } from "./rule.ts"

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
// [2026-10-28: three sites 502/503 at 01:00, 200 the same day], and cloudflare's
// 520-524: the site's server behind it down, slow, or unreachable
export const outages = [502, 503, 504, 520, 521, 522, 523, 524]

export const isOutage = (status: number | null) =>
  status !== null && outages.includes(status)

// fastly's bot check: a 200 page with a challenge cookie instead of the page
// asked for [bandcamp track and album pages, 2026-10-30]
export const isChallenge = ({ hops }: { hops: Hop[] }) =>
  hops.some((hop) => !!hop.headers.get("set-cookie")?.includes("_fs_ch_"))

// a site that declined to answer, was down, or no answer at all: rule C2
export const isRefusal = (status: number | null) =>
  status !== null &&
  (refusals.includes(status) || isOutage(status) || status >= 800)
