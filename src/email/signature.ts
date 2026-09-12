// Every mail leaves as machine@femalepressure.net, but they are written in two
// voices: link deliveries the machine is plainly responsible for, and mails that
// carry an admin's decision (approval, decline, revoked invitation), which the
// people behind that decision sign. Both sign-offs and the greeting live here,
// so changing any of them is one edit rather than one per template.

export const MACHINE_SIGNOFF = `best wishes,
machine@femalepressure.net`

export const ADMIN_SIGNOFF = `all the best,
your f:p admin squad`

export const greeting = (greetingName: string): string =>
  `dear ${greetingName},`
