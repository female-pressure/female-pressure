import type { Instrumentation } from "next"

import { logError } from "@/lib/log"

/*
 * Next calls this for every error it handles server-side — a render, a route
 * handler, a server action. A notification, not a handler: the return value is
 * ignored, nothing global is installed, nothing about the handling changes.
 * Not the register() hook removed in 1320c98d, which caught the whole process.
 *
 * The point is the date. Next prints such an error itself, with a ⨯ and no
 * timestamp, and nothing in src/ sees it, so it could only be placed in time
 * by the dated lines around it. This writes it once more, dated, with the
 * digest error.tsx shows the member — so the code on a screenshot leads to a
 * line with a time on it.
 *
 * Errors our own code catches never arrive here: routes and actions return a
 * result and log their own dated line with a reference. Headers are
 * deliberately not logged, they carry the session cookie.
 */

// notFound(), forbidden(), unauthorized() and redirect() throw with one of
// these digests: that is how they work, not a failure. next filters them out
// on the rendering path but not for route handlers, so this does.
const controlFlowDigests = ["NEXT_REDIRECT", "NEXT_HTTP_ERROR_FALLBACK"]

const digestOf = (error: unknown) => {
  const digest = (error as { digest?: unknown } | null)?.digest
  return typeof digest === "string" ? digest : null
}

export const onRequestError: Instrumentation.onRequestError = (
  error,
  request,
  context
) => {
  const digest = digestOf(error)
  if (digest && controlFlowDigests.some((code) => digest.startsWith(code))) {
    return
  }

  // the digest is the code error.tsx shows the member, so it goes first, in
  // the shape of genericDatabaseError's reference. it hashes message and
  // stack, so every occurrence of one failure shares it
  logError(
    `${digest ? `[${digest}] ` : ""}${context.routeType} ${request.method} ${request.path}`,
    error
  )
}
