// so user@domain never crosses to the client as one string; validation
// guarantees exactly one "@"
const splitEmail = (email: string) => {
  const [user, domain] = email.split("@")
  return { user, domain }
}

// pre-split, so no address appears whole in the served html (see PublicEmail);
// per-record addresses go through splitEmail at the call site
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
