import { ask, type Failure } from "./ask.ts"
import { decide, type Asked, type Decision, type Queue } from "./decide.ts"
import { isChallenge, isOutage, isRefusal } from "./judge.ts"
import { finalUrl, sameTarget } from "./probe.ts"
import type { Answer, HostVerdict } from "./rule.ts"
import { applies, type NamedRule } from "./rules.ts"

const permanent = (status: number) => status === 301 || status === 308

// a link has moved only if its own first answer is 301 or 308; then the target
// of the last permanent hop in that opening run: rule C4
function movedTo(answer: Answer | Failure): string | null {
  let location: string | null = null
  for (const hop of answer.hops) {
    if (!permanent(hop.status)) {
      break
    }
    location = hop.location
  }
  return location
}

export interface LinkRow {
  link: string
  host: string
  // the host's verdict from linkcheck_hosts: rules H1 to H3
  hostVerdict: string
  // where a redirect host sends a missing page
  hostTarget: string
  medium: string
  // where the current result was decided, while max_catalog's linkchecks /
  // result holds it; empty without a result or after that
  resultFrom: string
  // the last check as written: where from, its result and status
  lastFrom: string
  lastResult: string
  lastStatus: number | null
}

export interface Outcome {
  link: string
  result: "ok" | "broken" | null
  rule: string | null
  evidence: string
  status: number | null
  error: string | null
  redir: string | null
  location: string | null
  checkTs: string
  // nothing decided while a rule that applies sat the run out: the row keeps
  // what the last run that could ask wrote
  keep: boolean
  // a bot check answered instead of the page: kept like an outage
  challenged: boolean
  // nothing decided and an answer, an api one included, was down or refused
  outage: boolean
  refused: boolean
}

const statusOf = (answer: Answer | Failure) =>
  "failed" in answer ? answer.failed : answer.status

// the first rule with a result decides. status and redirects come from the
// answer it decided on, or, where nothing decided, from the last website or
// host rule's answer. an api rule's answer leaves them empty
function outcome(
  link: string,
  tried: [NamedRule, Decision][],
  held: boolean
): Outcome {
  const decided = tried.find(([, decision]) => decision.result)
  const [rule, decision] = decided ?? [null, null]
  const seen = decided
    ? rule?.checker === "api"
      ? undefined
      : decision?.answer
    : tried.findLast(([r, d]) => r.checker !== "api" && d.answer)?.[1].answer
  const failed = seen && "failed" in seen ? seen : null
  const redirects = seen?.hops
    .filter((hop) => hop.status >= 300 && hop.status < 400)
    .map((hop) => hop.status)
  return {
    link,
    result:
      decision?.result === "alive"
        ? "ok"
        : decision?.result === "dead"
          ? "broken"
          : null,
    rule: rule?.name ?? null,
    evidence: (decided
      ? (decision?.evidence ?? "")
      : tried.length
        ? tried.map(([r, d]) => `${r.name}: ${d.evidence ?? ""}`).join("; ")
        : "no rule applies"
    ).slice(0, 1000),
    status: !seen ? null : "failed" in seen ? seen.failed : seen.status,
    error: failed ? failed.message : null,
    redir: redirects?.length ? redirects.join(" ") : null,
    location: seen ? movedTo(seen) : null,
    checkTs: new Date().toISOString(),
    keep: held && !decided,
    challenged: tried.some(([, d]) => !!d.answer && isChallenge(d.answer)),
    outage:
      !decided &&
      tried.some(([, d]) => !!d.answer && isOutage(statusOf(d.answer))),
    refused:
      !decided &&
      tried.some(([, d]) => !!d.answer && isRefusal(statusOf(d.answer))),
  }
}

// the same address with the other protocol
const swapped = (link: string) =>
  link.startsWith("https:") ? "http:" + link.slice(6) : "https:" + link.slice(5)

// no connection or no handshake: not a missing host (806), not a slow site (828)
const unconnected = new Set([800, 807, 860])

// for a link the host rule asked. a link that cannot be reached is broken when
// the other protocol works; an http link that works gets its https address
// where that works too. either goes to location, for "use new link"
async function otherProtocol(
  row: LinkRow,
  o: Outcome,
  tried: [NamedRule, Decision][],
  queue: Queue,
  key: string
): Promise<Outcome> {
  const [rule, decision] = tried.at(-1) ?? []
  const answer = decision?.answer
  if (rule?.checker !== "host" || !answer || o.result === "broken") {
    return o
  }
  const other = swapped(row.link)
  const protocol = (url: string) => url.slice(0, url.indexOf(":"))
  if ("failed" in answer) {
    if (answer.hops.length || !unconnected.has(answer.failed)) {
      return o
    }
    const there = await queue(key, () => ask({ url: other }, true))
    if ("failed" in there || there.status !== 200) {
      return o
    }
    const landed = finalUrl(other, there.hops)
    // back on the link itself: it only failed once
    if (
      protocol(landed) === protocol(row.link) &&
      sameTarget(landed, row.link)
    ) {
      return o
    }
    return {
      ...o,
      result: "broken",
      rule: rule.name,
      evidence: `only ${protocol(other)} works`,
      location: landed,
      keep: false,
      outage: false,
      refused: false,
    }
  }
  if (
    !row.link.startsWith("http:") ||
    answer.status !== 200 ||
    answer.hops.length > 1
  ) {
    return o
  }
  const there = await queue(key, () => ask({ url: other }, true))
  return !("failed" in there) && there.status === 200 && there.hops.length === 1
    ? { ...o, evidence: `${o.evidence}; https works too`, location: other }
    : o
}

// a link's own rules in order: its medium's api rules, then its website rules
// (rule C1)
const ownRules = (rules: NamedRule[], row: LinkRow) =>
  [
    ...rules.filter((r) => r.checker === "api" && r.medium === row.medium),
    ...rules.filter((r) => r.checker === "website" && r.medium === row.medium),
  ].filter((r) => applies(r, row.link))

export const hasOwnRule = (rules: NamedRule[], row: LinkRow) =>
  ownRules(rules, row).length > 0

// only a link none of its own rules applies to goes to the host rule
const rulesFor = (rules: NamedRule[], row: LinkRow) => {
  const own = ownRules(rules, row)
  return own.length
    ? own
    : rules.filter((r) => r.checker === "host" && applies(r, row.link))
}

// one link through its rules: the first result decides. a rule that failed its
// check is not asked
export async function checkLink(
  row: LinkRow,
  rules: NamedRule[],
  skipped: Set<string>,
  queue: Queue
): Promise<Outcome> {
  // a medium's requests share one queue, whichever rule asks; others the host's
  const key = row.medium || row.host
  const asked: Asked = new Map()
  const tried: [NamedRule, Decision][] = []
  let held = false
  for (const rule of rulesFor(rules, row)) {
    if (skipped.has(rule.name)) {
      held = true
      continue
    }
    const decision = await decide(
      rule,
      row.link,
      {
        verdict: row.hostVerdict as HostVerdict,
        target: row.hostTarget || null,
      },
      queue,
      key,
      asked
    )
    tried.push([rule, decision])
    if (decision.result) {
      break
    }
  }
  return otherProtocol(row, outcome(row.link, tried, held), tried, queue, key)
}
