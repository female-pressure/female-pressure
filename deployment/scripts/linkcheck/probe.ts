import { isCosmeticRedirect } from "./cosmeticRedirect.ts"
import { ask } from "./ask.ts"
import type { Queue } from "./decide.ts"
import type { Hop } from "./rule.ts"

const token = "fp-probe-9x7q2nosuch"
// the part of the token a rewrite keeps, whatever it does to case and dashes
const mark = "9x7q2nosuch"

// the invented twin: last path segment replaced, any extension kept, so the
// server routes it the way it routes the real one. segments of digits only go:
// they name an existing article or entry. a root link has no segment to
// replace, so the token is appended
export function twin(link: string): string {
  const base = link.replace(/[?#].*$/, "").replace(/\/$/, "")
  const origin = /^https?:\/\/[^/]+/.exec(base)?.[0] ?? base
  const segments = base.slice(origin.length).split("/").filter(Boolean)
  const last = segments.pop()
  if (last === undefined) {
    return `${origin}/${token}`
  }
  const extension = last.includes(".") ? last.slice(last.lastIndexOf(".")) : ""
  const kept = segments.filter((segment) => !/^\d+$/.test(segment))
  return [origin, ...kept, `${token}${extension}`].join("/")
}

// the depth a link is probed at: the segments of its twin's path. a root link
// and a link of one segment share the twin /token, so they share the depth
export const depthOf = (link: string) =>
  new URL(twin(link)).pathname.split("/").filter(Boolean).length

// the second invented address, at the root, of another form than the twin
export const rootTwin = (link: string) =>
  `${new URL(link).origin}/${token}/${token}`

export interface First {
  status: number
  // the target, when the answer redirects
  location: string | null
}

// the first answer after cosmetic redirects
export function firstAnswer(url: string, hops: Hop[]): First | null {
  let current = url
  for (const hop of hops) {
    const redirect = hop.status >= 300 && hop.status < 400
    if (redirect && hop.location && isCosmeticRedirect(current, hop.location)) {
      current = hop.location
      continue
    }
    return { status: hop.status, location: redirect ? hop.location : null }
  }
  return null
}

export type ProbeVerdict = "strict" | "soft404" | "redirect"

export interface Probe {
  host: string
  link: string
  invented: string
  live: First | null
  twin: First | null
  // the status after all redirects, 800 + curl's exit code on a failure
  finalLive: number
  finalTwin: number
  root: First | null
  finalRoot: number
  rootUrl: string
  verdict: ProbeVerdict | null
}

// the address after all redirects
export const finalUrl = (url: string, hops: Hop[]) =>
  hops.length > 1 ? (hops[hops.length - 2]?.location ?? url) : url

// the same host, http or https, with or without www
export function sameHost(a: string, b: string) {
  const host = (url: string) => new URL(url).hostname.replace(/^www\./, "")
  try {
    return host(a) === host(b)
  } catch {
    return false
  }
}

// a target that is the same address, but for http, www or a trailing slash
export const sameTarget = (a: string, b: string) =>
  a === b || isCosmeticRedirect(a, b) || isCosmeticRedirect(b, a)

interface Reply {
  first: First | null
  final: number
  finalUrl: string
}

// the control: the real link ends in a 200 on its own host, or the pair says
// nothing about what the host does with a missing page. an invented address
// that is redirected and ends in 404 or 410 is a strict host's; one that ends
// in 200 is a redirect host's only if the root twin is sent to the same target
// and the target does not carry the invented address, otherwise soft404; no
// verdict if the root twin got no answer
function verdictOf(
  link: string,
  live: Reply,
  invented: Reply,
  second: Reply
): ProbeVerdict | null {
  if (live.final !== 200 || !sameHost(link, live.finalUrl) || !invented.first) {
    return null
  }
  const { status, location } = invented.first
  // some sites fail with 500 on a page that does not exist
  // [refugeworldwide.com, 2026-10-26]: no 200 either
  if (status === 404 || status === 410 || status === 500) {
    return "strict"
  }
  if (status === 200) {
    return "soft404"
  }
  if (status < 300 || status > 399 || !location) {
    return null
  }
  if (invented.final === 404 || invented.final === 410) {
    return "strict"
  }
  if (invented.final !== 200) {
    return null
  }
  const other = second.first
  if (!other) {
    return null
  }
  return !location.toLowerCase().includes(mark) &&
    other.location &&
    sameTarget(other.location, location)
    ? "redirect"
    : "soft404"
}

// one host: its link, then the invented twin, in the host's queue
export async function probe(
  host: string,
  link: string,
  queue: Queue
): Promise<Probe> {
  const invented = twin(link)
  const answer = async (url: string): Promise<Reply> => {
    const reply = await queue(host, () => ask({ url }, true))
    return {
      first: firstAnswer(url, reply.hops),
      final: "failed" in reply ? reply.failed : reply.status,
      finalUrl: finalUrl(url, reply.hops),
    }
  }
  // the root twin is asked for every host, so the two forms can be compared
  const rootUrl = rootTwin(link)
  const live = await answer(link)
  const inventedAnswer = await answer(invented)
  const root = await answer(rootUrl)
  return {
    host,
    link,
    invented,
    live: live.first,
    twin: inventedAnswer.first,
    finalLive: live.final,
    finalTwin: inventedAnswer.final,
    root: root.first,
    finalRoot: root.final,
    rootUrl,
    verdict: verdictOf(link, live, inventedAnswer, root),
  }
}
