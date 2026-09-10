// the admin routes answer 401 when the session is gone: a password reset or
// "end all sessions" elsewhere, or a page left open past its session. a full
// page load, not a router navigation, for the reason the force-logout form
// gives, with the current page as ?next= so logging in returns there
export function redirectAfterSessionEnded() {
  const next = window.location.pathname + window.location.search
  window.location.href = `/member/login?session=ended&next=${encodeURIComponent(next)}`
}
