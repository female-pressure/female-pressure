// the link check runner
//
// node linkcheck.ts check [rule ...]
//   runs each rule against its two test links and dates the ones that pass
// node linkcheck.ts run --from local|server [--parallel N]
//   the whole run: refreshes the sources, probes hosts without a verdict (from
//   server only those with new links), checks the links and writes the results
//   to linkchecks and linkcheck_changes. a link that got 502, 503 or 504 is
//   asked once more at the end. from local only the links the server did not
//   ask or was refused
// node linkcheck.ts probe --from local|server [--overwrite] [--report F] [--parallel N] [host ...]
//   probes the hosts of the links that reach host-default and writes their
//   verdicts to linkcheck_hosts. --overwrite: a soft404 does not stay, and a
//   host without a verdict loses its row. --report: every probed host to F,
//   tab-separated
// node linkcheck.ts probe-depths --from local|server --report F [--parallel N] [host ...]
//   probes the hosts with a verdict once more, with one link at each other
//   depth than the probed one, and reports to F where the verdict differs.
//   writes nothing to the database
// --parallel: at most N requests in flight; without it 4 from local, 24 from
// server

import { writeFileSync } from "node:fs"
import { parseArgs } from "node:util"
import {
  checkLink,
  hasOwnRule,
  type LinkRow,
  type Outcome,
} from "./checklink.ts"
import { sleep } from "./ask.ts"
import { isOutage, isRefusal } from "./judge.ts"
import {
  checkRules,
  inFlight,
  queues,
  say,
  warn,
  type Queue,
} from "./decide.ts"
import {
  passed,
  readLinks,
  readProbedHosts,
  refreshSources,
  register,
  writeHosts,
  writeResults,
} from "./db.ts"
import { depthOf, probe } from "./probe.ts"
import { loadRules, type NamedRule } from "./rules.ts"

// the run, in order

// from the mac only what the server did not ask, or left undecided because it
// was refused: the rest is the server's
const forLocal = (row: LinkRow) =>
  row.lastFrom !== "server" ||
  (row.lastResult === "" && isRefusal(row.lastStatus))

// an outage is asked again once this long after the links were first asked,
// so a maintenance window of a few minutes is over
const outageRetryAfter = 10 * 60_000

// more "host not found" than this in one run points to our network, not to
// that many dead sites: then none of them counts
const notFoundLimit = 30

function guardNotFound(outcomes: Outcome[]): Outcome[] {
  const notFound = outcomes.filter((o) => o.evidence === "host not found")
  if (notFound.length <= notFoundLimit) {
    return outcomes
  }
  warn(`${notFound.length} links: host not found. none counted as broken`)
  return outcomes.map((o) =>
    o.evidence === "host not found"
      ? { ...o, result: null, rule: null, evidence: "host not found, too many" }
      : o
  )
}

// hosts without a verdict. a host the probe could not decide has no row
// either, so the nightly server run takes only those with a link never
// checked; a local run, now and then, tries all of them again
const unprobed = (rules: NamedRule[], rows: LinkRow[], from: string) => [
  ...new Set(
    rows
      .filter(
        (row) =>
          row.host &&
          row.hostVerdict === "no host verdict" &&
          !hasOwnRule(rules, row) &&
          (from === "local" || row.lastFrom === "")
      )
      .map((row) => row.host)
  ),
]

const duration = (ms: number) =>
  `${Math.floor(ms / 60000)}:${String(Math.round(ms / 1000) % 60).padStart(2, "0")} min`

async function run(rules: NamedRule[], queue: Queue, from: string) {
  const started = Date.now()
  // 1. the rules: a rule that fails its own check sits this run out
  const passing = await checkRules(rules, queue)
  if (passing.size) {
    passed([...passing])
  }
  const skipped = rules.filter((rule) => !passing.has(rule.name))
  if (skipped.length) {
    say(`skipped, failed their check: ${skipped.map((r) => r.name).join(", ")}`)
  }
  // 2. the sources
  for (const line of refreshSources()) {
    say(`sources: ${line.replace("\t", " ")}`)
  }
  // 3. hosts without a verdict, so their verdicts count in this run
  const hosts = unprobed(rules, readLinks(), from)
  if (hosts.length) {
    await probeHosts(rules, queue, from, false, hosts, undefined)
  }
  // 4. the links through their rules
  const names = new Set(skipped.map((rule) => rule.name))
  const all = readLinks()
  const rows = from === "local" ? all.filter(forLocal) : all
  const asked = Date.now()
  const first = await Promise.all(
    rows.map((row) => checkLink(row, rules, names, queue))
  )
  // 4b. the outages once more, at the end
  const down = first.flatMap((o, i) => (isOutage(o.status) ? [i] : []))
  if (down.length) {
    await sleep(Math.max(0, asked + outageRetryAfter - Date.now()))
  }
  const again = await Promise.all(
    down.map((i) => checkLink(rows[i] as LinkRow, rules, names, queue))
  )
  down.forEach((i, n) => (first[i] = again[n] as Outcome))
  const outcomes = guardNotFound(first)
  // a refusal never replaces a result the other location decided, an outage
  // or a bot check no result at all, while max_catalog's linkchecks / result
  // holds it
  const held = outcomes.map(
    (o, i) =>
      !o.keep &&
      !!rows[i]?.resultFrom &&
      o.result === null &&
      (isOutage(o.status) ||
        o.challenged ||
        (rows[i]?.resultFrom !== from && isRefusal(o.status)))
  )
  // 5. the results
  const written = outcomes.filter((o, i) => !o.keep && !held[i])
  writeResults(written, from)
  const count = (result: Outcome["result"]) =>
    written.filter((o) => o.result === result).length
  say(
    `run from ${from}: ${outcomes.length} links checked, ${count("ok")} ok, ` +
      `${count("broken")} broken, ${count(null)} undecided, ` +
      `${outcomes.length - written.length} kept from an earlier run ` +
      `(${held.filter(Boolean).length} refused or down), ` +
      `${down.length} down asked again, ` +
      `${again.filter((o) => !isOutage(o.status)).length} answered, ` +
      (from === "local"
        ? `${all.length - rows.length} left to the server, `
        : "") +
      duration(Date.now() - started)
  )
}

// the host probe: the hosts of the links that reach host-default, one link
// per host, the shortest with a path

const hasPath = (link: string) => /^https?:\/\/[^/]+\/[^/?#]/.test(link)

const better = (a: string, b: string) =>
  hasPath(a) !== hasPath(b)
    ? hasPath(a)
    : a.length !== b.length
      ? a.length < b.length
      : a < b

async function probeHosts(
  rules: NamedRule[],
  queue: Queue,
  from: string,
  overwrite: boolean,
  only: string[],
  report: string | undefined
) {
  const started = Date.now()
  const pick = new Map<string, string>()
  for (const row of readLinks()) {
    if (!row.host || hasOwnRule(rules, row)) {
      continue
    }
    if (only.length && !only.includes(row.host)) {
      continue
    }
    const current = pick.get(row.host)
    if (current === undefined || better(row.link, current)) {
      pick.set(row.host, row.link)
    }
  }
  const probes = await Promise.all(
    [...pick].map(([host, link]) => probe(host, link, queue))
  )
  if (report) {
    const columns = [
      "host",
      "verdict",
      "status_live",
      "location_live",
      "final_live",
      "status_invented",
      "location_invented",
      "final_invented",
      "status_root",
      "location_root",
      "final_root",
      "probe_url",
      "invented_url",
      "root_url",
    ]
    const lines = probes.map((p) =>
      [p.host, p.verdict ?? "no verdict", p.live?.status, p.live?.location]
        .concat([p.finalLive, p.twin?.status, p.twin?.location, p.finalTwin])
        .concat([p.root?.status, p.root?.location, p.finalRoot])
        .concat([p.link, p.invented, p.rootUrl])
        .map((value) => String(value ?? ""))
        .join("\t")
    )
    writeFileSync(report, [columns.join("\t"), ...lines, ""].join("\n"))
    say(`report: ${report}`)
  }
  for (const line of writeHosts(probes, from, overwrite)) {
    say(`hosts: ${line.replace("\t", " ")}`)
  }
  say(
    `probe from ${from}: ${probes.length} hosts, ` +
      duration(Date.now() - started)
  )
}

// does a host's verdict hold at every depth its links are at: one link per
// other depth, probed like the first. only a report, the verdicts stay
async function probeDepths(
  rules: NamedRule[],
  queue: Queue,
  only: string[],
  report: string
) {
  const started = Date.now()
  const hosts = new Map(
    readProbedHosts()
      .filter((h) => !only.length || only.includes(h.host))
      .map((h) => [h.host, h])
  )
  // host and depth: the link to ask
  const pick = new Map<string, { host: string; depth: number; link: string }>()
  for (const row of readLinks()) {
    const known = hosts.get(row.host)
    if (!known || hasOwnRule(rules, row)) {
      continue
    }
    const depth = depthOf(row.link)
    if (depth === depthOf(known.probeUrl || row.link)) {
      continue
    }
    const key = `${row.host} ${depth}`
    const current = pick.get(key)
    if (current === undefined || better(row.link, current.link)) {
      pick.set(key, { host: row.host, depth, link: row.link })
    }
  }
  const probes = await Promise.all(
    [...pick.values()].map(async (p) => ({
      ...p,
      result: await probe(p.host, p.link, queue),
    }))
  )
  const columns = [
    "host",
    "verdict",
    "probed_depth",
    "depth",
    "verdict_here",
    "outcome",
    "status_live",
    "final_live",
    "status_invented",
    "location_invented",
    "final_invented",
    "status_root",
    "final_root",
    "link",
    "invented_url",
    "probe_url",
  ]
  const outcome = (p: (typeof probes)[number]) => {
    const here = p.result.verdict
    const stored = hosts.get(p.host)?.verdict
    return here === null ? "no verdict" : here === stored ? "same" : "differs"
  }
  const lines = probes.map((p) => {
    const known = hosts.get(p.host)
    const r = p.result
    const values: (string | number | null | undefined)[] = [
      p.host,
      known?.verdict,
      depthOf(known?.probeUrl || p.link),
      p.depth,
      r.verdict ?? "no verdict",
      outcome(p),
      r.live?.status,
      r.finalLive,
      r.twin?.status,
      r.twin?.location,
      r.finalTwin,
      r.root?.status,
      r.finalRoot,
      p.link,
      r.invented,
      known?.probeUrl,
    ]
    return values.map((value) => String(value ?? "")).join("\t")
  })
  writeFileSync(report, [columns.join("\t"), ...lines, ""].join("\n"))
  say(`report: ${report}`)
  const count = (name: string) =>
    probes.filter((p) => outcome(p) === name).length
  say(
    `probe-depths: ${hosts.size} hosts, ${probes.length} other depths: ` +
      `${count("same")} same, ${count("differs")} differ, ` +
      `${count("no verdict")} no verdict, ` +
      duration(Date.now() - started)
  )
}

// the modes

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      from: { type: "string" },
      overwrite: { type: "boolean" },
      report: { type: "string" },
      parallel: { type: "string" },
    },
  })
  const [mode, ...rest] = positionals
  // probe takes hosts, the other modes rule names
  const names = mode === "probe" || mode === "probe-depths" ? [] : rest
  const all = await loadRules()
  const { inactive, orphans } = register(all.map((rule) => rule.name))
  if (orphans.length) {
    say(`rules with a row but no file: ${orphans.join(", ")}`)
  }
  if (inactive.size) {
    say(`rules switched off: ${[...inactive].join(", ")}`)
  }
  const unknown = names.filter(
    (name) => !all.some((rule) => rule.name === name)
  )
  if (unknown.length) {
    throw new Error(`no such rule: ${unknown.join(", ")}`)
  }
  const active = all.filter(
    (rule) =>
      !inactive.has(rule.name) && (!names.length || names.includes(rule.name))
  )
  const from = values.from === "server" ? "server" : "local"
  const parallel = values.parallel ? Number(values.parallel) : inFlight[from]
  if (!Number.isInteger(parallel) || parallel < 1) {
    throw new Error("--parallel needs a whole number from 1")
  }
  const queue = queues(parallel)

  if (mode === "check") {
    const passing = await checkRules(active, queue)
    if (passing.size) {
      passed([...passing])
    }
  } else if (mode === "run") {
    if (values.from !== "local" && values.from !== "server") {
      throw new Error("run needs --from local or --from server")
    }
    await run(active, queue, values.from)
  } else if (mode === "probe") {
    if (values.from !== "local" && values.from !== "server") {
      throw new Error("probe needs --from local or --from server")
    }
    await probeHosts(
      active,
      queue,
      values.from,
      !!values.overwrite,
      rest,
      values.report
    )
  } else if (mode === "probe-depths") {
    if (values.from !== "local" && values.from !== "server") {
      throw new Error("probe-depths needs --from local or --from server")
    }
    if (!values.report) {
      throw new Error("probe-depths needs --report F")
    }
    await probeDepths(active, queue, rest, values.report)
  } else {
    throw new Error(
      "usage: linkcheck.ts check [rule ...] | run --from local|server [--parallel N] | probe --from local|server [--overwrite] [--report F] [--parallel N] [host ...] | probe-depths --from local|server --report F [--parallel N] [host ...]"
    )
  }
}

main().catch((error: unknown) => {
  warn(error instanceof Error ? error.message : String(error))
  process.exit(1)
})
