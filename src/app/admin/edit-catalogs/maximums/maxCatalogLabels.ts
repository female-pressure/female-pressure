import type { Route } from "next"
import type {
  MaxCatalogEntry,
  IntervalParts,
  MaxCatalogUsage,
} from "@/interfaces/models/maxCatalog"

// What each max_catalog row actually controls, in the words an admin thinks in.
// The keys are "<table_name>::<type>" as stored; the order here is the order the
// page shows them in. A row that is not listed still appears, labelled with its
// raw table_name / type, so nothing added to the catalog can go unnoticed.
// both lists are alphabetical by label. the two work field rows land next to
// each other anyway, which suits them: they are validated against each other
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
  "members::create_account": "create-account link validity",
  "log::anonymize": "deleted member: log anonymization delay",
  "members::email_verify": "email verification link validity",
  "members::invite_account": "invited admin: create-account link validity",
  "members::invite_verify": "invited admin: verification link validity",
  "ml_requests::re_subscription":
    "mailing list re-subscription: waiting period",
  "members::locked": "member record lock",
  "members::pw_reset": "password reset link validity",
  "names::slug_update": "slug change: waiting period",
}

// a caution shown beside the row it belongs to, with the link inside the
// sentence rather than trailing after it
export type RowNote = {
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
    after:
      " states this period in words in several places. change it there too.",
  },
}

export const entryNote = (
  entry: Pick<MaxCatalogEntry, "table_name" | "type">
): RowNote | null => ROW_NOTES[`${entry.table_name}::${entry.type}`] ?? null

export const entryKey = (
  entry: Pick<MaxCatalogEntry, "table_name" | "type">
): string => `${entry.table_name}::${entry.type}`

export const isMaximumEntry = (entry: MaxCatalogEntry): boolean =>
  entry.maximum !== null

// the label to show, falling back to the raw identifiers for an unknown row
export const entryLabel = (entry: MaxCatalogEntry): string => {
  const key = entryKey(entry)
  return (
    MAXIMUM_LABELS[key] ??
    INTERVAL_LABELS[key] ??
    `${entry.table_name} / ${entry.type}`
  )
}

// sort by the order of the label maps; unknown rows go last, alphabetically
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

// "03:00:00" reads as 3 hours, "6 mons" as 6 months - postgres rewrites what it
// is given, so the stored form is kept in the input and this is shown beside it
export const formatIntervalParts = (parts: IntervalParts | null): string => {
  if (!parts) {
    return ""
  }
  const unit = (value: number, name: string) =>
    `${value} ${name}${value === 1 ? "" : "s"}`
  const pieces = [
    parts.years && unit(parts.years, "year"),
    parts.months && unit(parts.months, "month"),
    parts.days && unit(parts.days, "day"),
    parts.hours && unit(parts.hours, "hour"),
    parts.minutes && unit(parts.minutes, "minute"),
    parts.seconds && unit(parts.seconds, "second"),
  ].filter((piece): piece is string => typeof piece === "string")
  return pieces.length > 0 ? pieces.join(" ") : "0 minutes"
}

// how many members hold more than the given number, from the usage spread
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
