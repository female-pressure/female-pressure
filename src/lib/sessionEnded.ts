// what the admin server actions and routes answer when there is no session.
// server actions have no status code, so the browser recognises the ended
// session by this text
// (as const: stays the literal type in the result objects, which the callers'
// narrowing on `problem` relies on)
export const notLoggedInProblem = "not logged in" as const

// the admin routes answer 401 when the session is gone: a password reset or
// "end all sessions" elsewhere, or a page left open past its session. a full
// page load, not a router navigation, for the reason the force-logout form
// gives, with the current page as ?next= so logging in returns there
export function redirectAfterSessionEnded() {
  const next = window.location.pathname + window.location.search
  window.location.href = `/member/login?session=ended&next=${encodeURIComponent(next)}`
}

// for a server action's error: when it says the session has ended, go to the
// login page (true), otherwise leave the error to the caller (false)
export function redirectIfSessionEnded(error: string | null | undefined) {
  if (error !== notLoggedInProblem) {
    return false
  }
  redirectAfterSessionEnded()
  return true
}
