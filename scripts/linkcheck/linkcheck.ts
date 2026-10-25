// the link check runner
//
// node linkcheck.ts check [rule ...]
//   runs each rule against its two test links and dates the ones that pass
// node linkcheck.ts run --from local|server
//   the whole run: refreshes the sources, checks every link and writes the
//   results to linkchecks and linkcheck_changes
// node linkcheck.ts api --copyfile F --decided D --remaining R
//   the api pass for brokenlinks.sh, until the app reads linkchecks: reads the
//   copyfile (link, host verdict, medium), writes the links an api rule decided
//   to D in the eight fields of brokenlinks, and every other line to R

import { readFileSync, writeFileSync } from "node:fs"
import { parseArgs } from "node:util"
import { checkLink, type Outcome } from "./checklink.ts"
import { checkRules, decide, queues, say, warn, type Queue } from "./decide.ts"
import {
  passed,
  readLinks,
  refreshSources,
  register,
  writeResults,
} from "./db.ts"
import type { HostVerdict } from "./rule.ts"
import { applies, loadRules, type NamedRule } from "./rules.ts"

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

// the api pass for brokenlinks.sh

// copy text format: no tab, newline or backslash inside a field
const flat = (text: string) => text.replace(/[\t\n\r\\]/g, " ")

async function apiPass(
  rules: NamedRule[],
  queue: Queue,
  files: { copyfile: string; decided: string; remaining: string }
) {
  const lines = readFileSync(files.copyfile, "utf8").split("\n").filter(Boolean)
  let asked = 0
  const results = await Promise.all(
    lines.map(async (line) => {
      const [link = "", host = "unprobed", medium = ""] = line.split("\t")
      const own = rules.filter((r) => r.medium === medium && applies(r, link))
      if (own.length) {
        asked++
      }
      // the next rule only when the one before concluded nothing
      for (const rule of own) {
        const judgement = await decide(
          rule,
          link,
          host as HostVerdict,
          queue,
          medium
        )
        if (judgement.result) {
          const message = `decided by api: ${rule.name} (${judgement.evidence ?? ""})`
          const ok = judgement.result === "alive" ? "t" : "f"
          return `${link}\t\\N\t\\N\t${flat(message)}\t\\N\t\\N\t\\N\t${ok}`
        }
      }
      return null
    })
  )
  const decided = results.filter((row) => row !== null)
  const remaining = lines.filter((_, i) => results[i] === null)
  writeFileSync(files.decided, decided.map((row) => row + "\n").join(""))
  writeFileSync(files.remaining, remaining.map((row) => row + "\n").join(""))
  say(
    `api pass: ${asked} links asked about, ${decided.length} decided, ${remaining.length} left for the website check`
  )
}

// the modes

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      copyfile: { type: "string" },
      decided: { type: "string" },
      remaining: { type: "string" },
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
  } else if (mode === "api") {
    const { copyfile, decided, remaining } = values
    if (!copyfile || !decided || !remaining) {
      throw new Error("api needs --copyfile, --decided and --remaining")
    }
    const api = active.filter((rule) => rule.checker === "api")
    const passing = await checkRules(api, queue)
    if (passing.size) {
      passed([...passing])
    }
    const skipped = api.filter((rule) => !passing.has(rule.name))
    if (skipped.length) {
      say(
        `skipped, failed their check: ${skipped.map((r) => r.name).join(", ")}`
      )
    }
    await apiPass(
      api.filter((rule) => passing.has(rule.name)),
      queue,
      { copyfile, decided, remaining }
    )
  } else {
    throw new Error(
      "usage: linkcheck.ts check [rule ...] | run --from local|server | api --copyfile F --decided D --remaining R"
    )
  }
}

main().catch((error: unknown) => {
  warn(error instanceof Error ? error.message : String(error))
  process.exit(1)
})
