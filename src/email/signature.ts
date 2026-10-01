// Every mail leaves from the machine address, in two voices: link deliveries
// the machine signs, and admin decisions the people behind them sign. Kept here
// so a change is one edit rather than one per template.

export const MACHINE_SIGNOFF = `best wishes,
machine@femalepressure.net`

export const ADMIN_SIGNOFF = `all the best,
your f:p admin squad`

export const greeting = (greetingName: string): string =>
  `dear ${greetingName},`
