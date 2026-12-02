import type { Route } from "next"
import type {
  MaxCatalogEntry,
  IntervalParts,
  MaxCatalogUsage,
} from "@/interfaces/models/maxCatalog"

// this order is the page's order: alphabetical by label, which keeps the two
// work field rows together (they are validated against each other)
const MAXIMUM_LABELS: Record<string, string> = {
  "names::affiliation": "affiliations",
  "names::alias": "aliases",
  "names::band": "band names",
  "names::booking_contact": "booking contacts",
  "geo_conn::all": "locations",
  "fieldsgenres_conn::music genre": "music genres",
  "names::link": "web links",
  "fieldsgenres_conn::work field": "work fields",
  "members::join_work_fields": "work fields on the join form",
}

// each interval label leads with its subject, so alphabetical reads sensibly
const INTERVAL_LABELS: Record<string, string> = {
  "members::locked": "admins: member record lock",
  "members::create_account": "create-account link validity",
  "members::create_account_reminder":
    "create-account reminder: time before expiry",
  "log::anonymize": "deleted member: log anonymization delay",
  "members::email_verify": "email verification link validity",
  "members::invite_account": "invited admin: create-account link validity",
  "members::invite_verify": "invited admin: verification link validity",
  "linkcheck_changes::retention": "link check: history kept",
  "linkchecks::result": "link check: result kept against refusals",
  "linkchecks::verdict": "link check: verdict validity",
  "ml_requests::re_subscription":
    "mailing list re-subscription: waiting period",
  "members::old_login_reset_password": "old username check: link validity",
  "members::pw_reset": "password reset link validity",
  "names::slug_update": "slug change: waiting period",
}

// a caution beside its row, with the link inside the sentence
type RowNote = {
  before: string
  linkText: string
  href: Route
  after: string
}

const ROW_NOTES: Record<string, RowNote> = {
  "log::anonymize": {
    before: "the ",
    linkText: "privacy notice",
    href: "/privacy",
    after: " states this period in several places. change it there too.",
  },
}

// an explanation beside the row
const ROW_INFO: Record<string, string> = {
  "members::create_account_reminder": "a new link is sent, once per member",
  "linkchecks::result":
    "a refusal [401, 403, 406, 429, 999 or no answer] from one location [server, local] does not replace the other location's result.",
  "linkcheck_changes::retention":
    "older changes and verdicts are deleted nightly",
}

export const entryInfo = (
  entry: Pick<MaxCatalogEntry, "table_name" | "type">
): string | null => ROW_INFO[`${entry.table_name}::${entry.type}`] ?? null

export const entryNote = (
  entry: Pick<MaxCatalogEntry, "table_name" | "type">
): RowNote | null => ROW_NOTES[`${entry.table_name}::${entry.type}`] ?? null

export const entryKey = (
  entry: Pick<MaxCatalogEntry, "table_name" | "type">
): string => `${entry.table_name}::${entry.type}`

export const isMaximumEntry = (entry: MaxCatalogEntry): boolean =>
  entry.maximum !== null

// unknown rows show their raw identifiers, so nothing new goes unnoticed
export const entryLabel = (entry: MaxCatalogEntry): string => {
  const key = entryKey(entry)
  return (
    MAXIMUM_LABELS[key] ??
    INTERVAL_LABELS[key] ??
    `${entry.table_name} / ${entry.type}`
  )
}

// unknown rows go last, alphabetically
export const sortEntries = (entries: MaxCatalogEntry[]): MaxCatalogEntry[] => {
  const order = [
    ...Object.keys(MAXIMUM_LABELS),
    ...Object.keys(INTERVAL_LABELS),
  ]
  const position = (entry: MaxCatalogEntry) => {
    const index = order.indexOf(entryKey(entry))
    return index === -1 ? order.length : index
  }
  return [...entries].sort((a, b) => {
    const byOrder = position(a) - position(b)
    return byOrder !== 0 ? byOrder : entryKey(a).localeCompare(entryKey(b))
  })
}

// postgres rewrites intervals ("6 mons"), so the input keeps the stored form
// and this readable one is shown beside it
export const formatIntervalParts = (parts: IntervalParts | null): string => {
  if (!parts) {
    return ""
  }
  const unit = (value: number, name: string) =>
    `${value} ${name}${value === 1 ? "" : "s"}`
  const pieces = [
    parts.years && unit(parts.years, "year"),
    parts.months && unit(parts.months, "month"),
    // postgres stores weeks as days
    parts.days % 7 === 0
      ? parts.days && unit(parts.days / 7, "week")
      : unit(parts.days, "day"),
    parts.hours && unit(parts.hours, "hour"),
    parts.minutes && unit(parts.minutes, "minute"),
    parts.seconds && unit(parts.seconds, "second"),
  ].filter((piece): piece is string => typeof piece === "string")
  return pieces.length > 0 ? pieces.join(" ") : "0 minutes"
}

export const membersOver = (
  usage: MaxCatalogUsage | undefined,
  maximum: number
): number => {
  if (!usage) {
    return 0
  }
  return Object.entries(usage.spread).reduce(
    (total, [held, members]) =>
      Number(held) > maximum ? total + members : total,
    0
  )
}
