import type { Instrumentation } from "next"

import { logError } from "@/lib/log"

/*
 * Next calls this for every error it handles server-side: a server component
 * that threw while rendering, a route handler, a server action. It is a
 * notification rather than a handler - the return value is ignored, and if it
 * throws, next catches that too (base-server.js:457). Nothing global is
 * installed and nothing changes about how the error is handled.
 *
 * ⚠️ Not the same thing as the instrumentation.ts removed in 1320c98d. That one
 * exported register() and installed process-level uncaughtException and
 * unhandledRejection handlers, which caught everything in the process, the dev
 * server's own noise included. There is no register() here.
 *
 * The point is the date. An error that reaches a page's error boundary is
 * printed by next itself, with a ⨯ and no timestamp, and nothing in src/ ever
 * sees it - so the only way to place one in time was to bracket it between the
 * dated lines above and below. This writes the same failure once more, dated,
 * carrying the digest error.tsx shows the member, so the code on their
 * screenshot leads to a line with a time on it.
 *
 * Errors our own code catches never arrive here: the route handlers and the
 * server actions return a result instead of throwing, and log their own dated
 * line with a six-character reference. So a line from here means nothing in
 * src/ handled it.
 *
 * Headers are deliberately not logged. They carry the session cookie.
 */

// next's own control-flow errors - notFound(), forbidden(), unauthorized() and
// redirect() - travel as thrown errors carrying one of these digests. They are
// how those functions work, not failures, and must not be logged. The rendering
// path filters them out before the hook (getDigestForWellKnownError in
// create-error-handler.js); a route handler's are not filtered, so this does it.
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

  // the digest is the code error.tsx puts on the page, so it goes first, in the
  // same shape as the reference from genericDatabaseError. it is a hash of the
  // message and stack, so every occurrence of one failure shares it.
  logError(
    `${digest ? `[${digest}] ` : ""}${context.routeType} ${request.method} ${request.path}`,
    error
  )
}
