import { readdirSync } from "node:fs"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import type { Result, Rule } from "./rule.ts"

export type NamedRule = Rule & { name: string }

const dir = join(import.meta.dirname, "rules")
const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/
const checkers = ["api", "website", "host"]

export const applies = (rule: Rule, link: string) =>
  rule.applies.test(link) && !rule.appliesNot?.test(link)

export const allowed = (rule: Rule, result: Result) =>
  rule.mayConclude === "both" || rule.mayConclude === result

// what a rule file must hold before the runner trusts it
function problem(name: string, rule: Rule | undefined): string | null {
  if (!kebab.test(name)) {
    return "the file name is not kebab-case"
  }
  if (!rule) {
    return "no default export"
  }
  if (!checkers.includes(rule.checker)) {
    return `checker ${rule.checker}`
  }
  if (!["alive", "dead", "both"].includes(rule.mayConclude)) {
    return `mayConclude ${rule.mayConclude}`
  }
  if (rule.applies.global || rule.appliesNot?.global) {
    return "a pattern with the g flag remembers its last match"
  }
  for (const link of [rule.testLinks?.alive, rule.testLinks?.dead]) {
    if (!link || !applies(rule, link)) {
      return `test link outside the rule's own pattern: ${link}`
    }
  }
  return null
}

// every file in rules/, api rules first, then by order: rule C1
export async function loadRules(): Promise<NamedRule[]> {
  const rules: NamedRule[] = []
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
    const name = file.slice(0, -3)
    const rule = (await import(pathToFileURL(join(dir, file)).href)).default as
      | Rule
      | undefined
    const found = problem(name, rule)
    if (found || !rule) {
      throw new Error(`rules/${file}: ${found}`)
    }
    rules.push({ ...rule, name })
  }
  return rules.sort(
    (a, b) =>
      checkers.indexOf(a.checker) - checkers.indexOf(b.checker) ||
      a.order - b.order
  )
}
