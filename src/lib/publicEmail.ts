// Splits a validated address for PublicEmail so the clean user@domain never
// crosses to the client as one string. Assumes exactly one "@" (guaranteed by
// our email validation).
const splitEmail = (email: string) => {
  const [user, domain] = email.split("@")
  return { user, domain }
}

// Central registry of the fixed, site-wide public addresses. Each is pre-split
// via splitEmail so the clean user@domain never appears as one string in the
// served HTML — see PublicEmail for the rationale. Add reused addresses here
// and reference them as {...EMAILS.info}; keep per-record/dynamic addresses
// (e.g. a member's contact) going through splitEmail() at the call site.
const EMAILS = {
  info: splitEmail("info@femalepressure.net"),
  concierge: splitEmail("concierge@femalepressure.net"),
  podcast: splitEmail("podcast@femalepressure.net"),
  data: splitEmail("data@femalepressure.net"),
  bandcamp: splitEmail("bandcamp@femalepressure.net"),
  rojava: splitEmail("rojava@femalepressure.net"),
  vs: splitEmail("vs@femalepressure.net"),
  list: splitEmail("list@mailman.femalepressure.net"),
  listLeave: splitEmail("list-leave@mailman.femalepressure.net"),
} as const

export { splitEmail, EMAILS }
