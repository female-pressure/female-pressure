// the link check runner
//
// node linkcheck.ts check [rule ...]
//   runs each rule against its two test links and dates the ones that pass
// node linkcheck.ts run --from local|server
//   the whole run: refreshes the sources, checks every link and writes the
//   results to linkchecks and linkcheck_changes

import { parseArgs } from "node:util"
import { checkLink, type Outcome } from "./checklink.ts"
import { checkRules, queues, say, warn, type Queue } from "./decide.ts"
import {
  passed,
  readLinks,
  refreshSources,
  register,
  writeResults,
} from "./db.ts"
import { loadRules, type NamedRule } from "./rules.ts"

// the run, in order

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
  // 3. every link through its rules
  const names = new Set(skipped.map((rule) => rule.name))
  const outcomes = await Promise.all(
    readLinks().map((row) => checkLink(row, rules, names, queue))
  )
  // 4. the results
  const written = outcomes.filter((o) => !o.keep)
  writeResults(written, from)
  const count = (result: Outcome["result"]) =>
    written.filter((o) => o.result === result).length
  say(
    `run from ${from}: ${outcomes.length} links checked, ${count("ok")} ok, ` +
      `${count("broken")} broken, ${count(null)} undecided, ` +
      `${outcomes.length - written.length} kept from an earlier run, ` +
      duration(Date.now() - started)
  )
}

// the modes

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      from: { type: "string" },
    },
  })
  const [mode, ...names] = positionals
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
  const queue = queues()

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
  } else {
    throw new Error(
      "usage: linkcheck.ts check [rule ...] | run --from local|server"
    )
  }
}

main().catch((error: unknown) => {
  warn(error instanceof Error ? error.message : String(error))
  process.exit(1)
})
