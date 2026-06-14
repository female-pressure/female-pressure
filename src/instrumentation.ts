// runs once when the server process starts (next 16, nodejs runtime)
//
// purpose:
//   1. stop a client that disconnects mid-request (ECONNRESET / "aborted")
//      from taking the whole node process down
//   2. log anything else that reaches the process level, so a genuine crash
//      is finally visible in node-test-server.log instead of dying silently
//
// note: for now this logs and survives everything (pure diagnosis + the abort
// fix). it never calls process.exit, so it cannot make anything worse. once we
// know what (if anything) else shows up, we can decide whether real uncaught
// errors should exit so monit restarts cleanly.

export function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") {
    return
  }

  const isClientAbort = (e: unknown): boolean => {
    const err = e as NodeJS.ErrnoException | undefined
    return err?.code === "ECONNRESET" || err?.message === "aborted"
  }

  process.on("uncaughtException", (error) => {
    if (isClientAbort(error)) {
      // eslint-disable-next-line no-console
      console.error(
        "[instrumentation] ignored client abort (uncaughtException):",
        (error as Error).message
      )
      return
    }
    // eslint-disable-next-line no-console
    console.error("[instrumentation] uncaughtException:", error)
  })

  process.on("unhandledRejection", (reason) => {
    if (isClientAbort(reason)) {
      // eslint-disable-next-line no-console
      console.error(
        "[instrumentation] ignored client abort (unhandledRejection)"
      )
      return
    }
    // eslint-disable-next-line no-console
    console.error("[instrumentation] unhandledRejection:", reason)
  })
}
