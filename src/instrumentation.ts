import type { Instrumentation } from "next"

import { logError } from "@/lib/log"

/*
 * Next calls this for every server-side error it handles; a notification only,
 * it changes nothing about the handling. Next prints such errors without a
 * timestamp, so this logs them again, dated, with the digest error.tsx shows
 * the member: the code on a screenshot leads to a dated line.
 *
 * Errors our own code catches never arrive here. Headers are not logged: they
 * carry the session cookie.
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

  // the digest is the code error.tsx shows the member, so it goes first, shaped
  // like our own references; repeats of one failure share it
  logError(
    `${digest ? `[${digest}] ` : ""}${context.routeType} ${request.method} ${request.path}`,
    error
  )
}
