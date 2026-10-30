import { ask, sleep, type Failure } from "./ask.ts"
import type { Answer, Host, Judgement } from "./rule.ts"
import { allowed, type NamedRule } from "./rules.ts"

export const say = (line: string) => process.stdout.write(line + "\n")
export const warn = (line: string) => process.stderr.write(line + "\n")

// the pause between two requests to one platform: rule X4
const pauses: Record<string, number> = {
  bandcamp: 1000,
  discogs: 2500,
  facebook: 1000,
  instagram: 500,
}

export type Queue = <T>(key: string, job: () => Promise<T>) => Promise<T>

// at most this many requests of ours in flight, across all queues. from the
// mac 24 got connections refused (2026-10-25)
export const inFlight = { local: 4, server: 24 }

function slots(size: number) {
  let free = size
  const waiting: (() => void)[] = []
  return async <T>(job: () => Promise<T>): Promise<T> => {
    if (free) {
      free--
    } else {
      await new Promise<void>((resolve) => waiting.push(resolve))
    }
    try {
      return await job()
    } finally {
      const next = waiting.shift()
      if (next) {
        next()
      } else {
        free++
      }
    }
  }
}

// one queue per platform or host, all of them in parallel: none has two
// requests of ours in flight
export function queues(size: number): Queue {
  const tails = new Map<string, Promise<unknown>>()
  const limit = slots(size)
  return (key, job) => {
    const run = (tails.get(key) ?? Promise.resolve()).then(() => limit(job))
    const pause = () => sleep(pauses[key] ?? 300)
    tails.set(key, run.then(pause, pause))
    return run
  }
}

// one link's requests: rules that ask the same thing share one answer
export type Asked = Map<string, Promise<Answer | Failure>>

export interface Decision extends Judgement {
  // the answer the judgement was made on, for status and redirects
  answer?: Answer | Failure
}

const short = (text = "") => text.replace(/\s+/g, " ").slice(0, 80)

// one rule about one link. a result outside the rule's mayConclude is refused
export async function decide(
  rule: NamedRule,
  link: string,
  host: Host,
  queue: Queue,
  key: string,
  asked: Asked = new Map()
): Promise<Decision> {
  try {
    const request = rule.request(link)
    if (!request) {
      return { result: null, evidence: "not asked" }
    }
    const follow = rule.checker !== "api"
    const id = JSON.stringify([request, follow])
    let pending = asked.get(id)
    if (!pending) {
      pending = queue(key, () => ask(request, follow))
      asked.set(id, pending)
    }
    const answer = await pending
    const judgement =
      "failed" in answer
        ? (rule.judgeFailure?.(answer) ?? { result: null })
        : rule.judge(answer, link, host)
    if ("failed" in answer && !judgement.result) {
      return { result: null, evidence: `no answer: ${answer.message}`, answer }
    }
    if (judgement.result && !allowed(rule, judgement.result)) {
      warn(`${rule.name} refused: ${judgement.result} for ${link}`)
      return { result: null, evidence: `refused ${judgement.result}`, answer }
    }
    return { ...judgement, answer }
  } catch (error) {
    return { result: null, evidence: `failed: ${String(error)}` }
  }
}

// a rule passes when its alive link comes back alive and its dead link dead -
// or with no result, where the rule may not conclude it. the test links sit
// on hosts that answer 404 for a missing page
export async function checkRules(
  rules: NamedRule[],
  queue: Queue
): Promise<Set<string>> {
  const results = await Promise.all(
    rules.map(async (rule) => {
      const key = rule.medium ?? "test links"
      const host: Host = { verdict: "strict", target: null }
      const [alive, dead] = await Promise.all([
        decide(rule, rule.testLinks.alive, host, queue, key),
        decide(rule, rule.testLinks.dead, host, queue, key),
      ])
      const pass =
        alive.result === (rule.mayConclude === "dead" ? null : "alive") &&
        dead.result === (rule.mayConclude === "alive" ? null : "dead")
      say(
        `${pass ? "pass" : "FAIL"}  ${rule.name}` +
          `  alive link: ${alive.result ?? "nothing"} (${short(alive.evidence)})` +
          `  dead link: ${dead.result ?? "nothing"} (${short(dead.evidence)})`
      )
      return pass ? rule.name : null
    })
  )
  return new Set(results.filter((name) => name !== null))
}
