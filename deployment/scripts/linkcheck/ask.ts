import tls from "node:tls"
import type { Answer, Hop, Request } from "./rule.ts"

// no DHE key exchange, as in browsers: a server that picks it with a short key
// fails in node ("dh key too small") but works for visitors [2026-11-06]
tls.DEFAULT_CIPHERS += ":!kDHE"

const agent = "female-pressure-linkcheck/1.0 (+https://femalepressure.net)"

export const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

// a request that got no answer: 800 plus curl's exit code, which is how the app
// reads it - rule C8
export interface Failure {
  failed: number
  message: string
  hops: Hop[]
}

// node's error names, mapped onto curl's exit codes
const exitCodes: [RegExp, number][] = [
  [/^(ENOTFOUND|EAI_AGAIN)$/, 6],
  [/^ECONNREFUSED$/, 7],
  [/^(TimeoutError|ETIMEDOUT|UND_ERR_\w*TIMEOUT)$/, 28],
  [/^(CERT_|ERR_TLS_CERT|UNABLE_TO_|DEPTH_ZERO|SELF_SIGNED)/, 60],
]

function failure(error: unknown, hops: Hop[]): Failure {
  const { name, message, cause } = error as {
    name?: string
    message?: string
    cause?: { code?: string; message?: string }
  }
  const code = cause?.code ?? name ?? ""
  const exitCode = exitCodes.find(([pattern]) => pattern.test(code))?.[1] ?? 0
  return {
    failed: 800 + exitCode,
    // without node's hint on how to run node
    message: (cause?.message ?? message ?? String(error)).replace(
      /; if the root CA is installed locally.*$/,
      ""
    ),
    hops,
  }
}

const resolve = (location: string | null, base: string) => {
  try {
    return location ? new URL(location, base).href : null
  } catch {
    return null
  }
}

// one attempt. follow: walk the redirects ourselves and keep every hop, within
// the time limit for the whole chain, like curl -m
async function once(
  request: Request,
  follow: boolean,
  limit: number
): Promise<Answer | Failure> {
  const hops: Hop[] = []
  const signal = AbortSignal.timeout(limit)
  let url = request.url
  try {
    for (;;) {
      const response = await fetch(url, {
        method: request.method ?? "GET",
        headers: { "user-agent": agent, ...request.headers },
        body: hops.length ? undefined : request.body,
        redirect: "manual",
        signal,
      })
      const location = resolve(response.headers.get("location"), url)
      hops.push({
        status: response.status,
        headers: response.headers,
        location,
      })
      if (
        !follow ||
        !location ||
        response.status < 300 ||
        response.status > 399
      ) {
        const body = request.method === "HEAD" ? "" : await response.text()
        return {
          status: response.status,
          headers: response.headers,
          body,
          hops,
        }
      }
      await response.body?.cancel()
      if (hops.length > 10) {
        return { failed: 847, message: "more than 10 redirects", hops }
      }
      url = location
    }
  } catch (error) {
    return failure(error, hops)
  }
}

// a request that got no answer within 10 s is tried once more after 2 s, with
// 20 s: some sites are that slow [2026-10-27]
export async function ask(
  request: Request,
  follow = false
): Promise<Answer | Failure> {
  const first = await once(request, follow, 10_000)
  if (!("failed" in first)) {
    return first
  }
  await sleep(2000)
  return once(request, follow, 20_000)
}
