// writes linkcheck-rules.html. run it after a rule changes, then upload the page
//
// node rules-page.ts --out F

import { writeFileSync } from "node:fs"
import { parseArgs } from "node:util"
import { readRuleStates } from "./db.ts"
import { say } from "./decide.ts"
import { loadRules, type NamedRule } from "./rules.ts"

const { values } = parseArgs({ options: { out: { type: "string" } } })
if (!values.out) {
  throw new Error("usage: rules-page.ts --out F")
}

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const kinds: Record<NamedRule["checker"], string> = {
  api: "API",
  website: "website",
  host: "host",
}

const concludes: Record<NamedRule["mayConclude"], string> = {
  both: "ok or broken",
  alive: "only ok",
  dead: "only broken",
}

// null: the host default, "": links without a medium
const groupOf = (rule: NamedRule) =>
  rule.medium === null
    ? "every other link"
    : rule.medium === ""
      ? "links without a medium"
      : rule.medium

// the media alphabetically, then links without a medium, the host default last
const groupRank = (rule: NamedRule) =>
  rule.medium === null ? 2 : rule.medium === "" ? 1 : 0

const pattern = (re: RegExp) => `<code>/${escape(re.source)}/${re.flags}</code>`

const link = (url: string) => `<a href="${escape(url)}">${escape(url)}</a>`

const rules = await loadRules()
const states = readRuleStates()
const today = new Date().toISOString().slice(0, 10)

const state = (rule: NamedRule) => {
  const row = states.get(rule.name)
  return {
    active: !row ? "no row yet" : row.active ? "yes" : "no, switched off",
    passed: row?.checkedOn || "never",
  }
}

// loadRules keeps the order the runner asks in: api rules first, then by order
const sorted = rules
  .map((rule, index) => ({ rule, index }))
  .sort(
    (a, b) =>
      groupRank(a.rule) - groupRank(b.rule) ||
      groupOf(a.rule).localeCompare(groupOf(b.rule)) ||
      a.index - b.index
  )
  .map(({ rule }) => rule)

const groups = new Map<string, NamedRule[]>()
for (const rule of sorted) {
  groups.set(groupOf(rule), [...(groups.get(groupOf(rule)) ?? []), rule])
}

const summary = sorted
  .map((rule) => {
    const { active, passed } = state(rule)
    return `\t\t<tr><td><a href="#${rule.name}">${rule.name}</a></td><td>${escape(groupOf(rule))}</td><td>${kinds[rule.checker]}</td><td>${concludes[rule.mayConclude]}</td><td>${active}</td><td>${passed}</td></tr>`
  })
  .join("\n")

const details = [...groups]
  .map(([group, members]) => {
    const tables = members
      .map((rule) => {
        const { active, passed } = state(rule)
        const rows = [
          ["links", escape(rule.links)],
          ["pattern", pattern(rule.applies)],
          ...(rule.appliesNot ? [["not for", pattern(rule.appliesNot)]] : []),
          ["checks", escape(rule.checks)],
          ["kind", `${kinds[rule.checker]}, order ${rule.order}`],
          ["concludes", concludes[rule.mayConclude]],
          [
            "test links",
            `alive: ${link(rule.testLinks.alive)}<br>dead: ${link(rule.testLinks.dead)}`,
          ],
          ["active", active],
          ["last passed", passed],
        ]
        return `\t<h3 id="${rule.name}">${rule.name}</h3>
\t<table class="rule">
${rows.map(([label, value]) => `\t\t<tr><td>${label}</td><td>${value}</td></tr>`).join("\n")}
\t</table>`
      })
      .join("\n")
    return `\t<h2>${escape(group)}</h2>\n${tables}`
  })
  .join("\n\n")

const page = `<!DOCTYPE HTML>
<html lang="en">
<head>
\t<meta charset="UTF-8">
\t<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
\t<link rel="stylesheet" href="docs.css">
\t<script src="docs.js" defer></script>
\t<title>link check rules</title>
\t<style>
\t\t.rule { width: 100%; }
\t\t.rule td:first-child { width: 110px; white-space: nowrap; color: var(--docs-muted); }
\t\t.rule code, .rule a { overflow-wrap: anywhere; }
\t</style>
</head>
<body>
<main class="docs-page">
\t<h1>link check rules</h1>
\t<p>Every rule the runner knows, by medium. A link goes through the rules of its medium in this order: API rules first, then website rules, each by its order. The first rule that concludes decides. A link no rule is for goes to the host default. The rules conclude alive or dead, shown on the admin pages as ok or broken. Many API rules ask a platform's oEmbed service. These words are explained in the overview's <a href="linkcheck.html#terminology">terminology</a>.</p>
\t<p>This page is written by <code>deployment/scripts/linkcheck/rules-page.ts</code> from the rule files and the table <code>linkcheck_rules</code>. Changes made by hand are lost the next time it runs.</p>

\t<table>
\t\t<tr><td><strong>rule</strong></td><td><strong>medium</strong></td><td><strong>kind</strong></td><td><strong>concludes</strong></td><td><strong>active</strong></td><td><strong>last passed</strong></td></tr>
${summary}
\t</table>

${details}
</main>
\t<footer>
\t\tgenerated ${today}
\t</footer>
</body>
</html>
`

writeFileSync(values.out, page)
say(`${rules.length} rules: ${values.out}`)
