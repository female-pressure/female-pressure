export interface MaxCatalogLimits {
  aliases: number
  bands: number
  affiliations: number
  links: number
  booking_contacts: number
  work_fields: number
  genres: number
  locations: number
  join_work_fields: number
}

export interface CatalogInterval {
  months: number
  days: number
  minutes: number
}

export interface MaxCatalogEntry {
  table_name: string
  type: string
  maximum: number | null
  // as postgres stores it - the form the admin edits and postgres round-trips
  // (03:00:00, 6 mons, 7 days)
  interval: string | null
  // the same interval broken into parts, so the page can print "3 hours"
  // instead of "03:00:00". null on a maximum row
  interval_parts: IntervalParts | null
}

/**
 * How many of a capped thing members hold: the highest anyone has, and how many
 * hold each count. A maximum lowered below what someone already has locks her
 * out of saving her profile, so the page shows that cost before the write.
 */
export interface MaxCatalogUsage {
  table_name: string
  type: string
  highest: number
  // count held -> how many members hold that many, e.g. { "1": 200, "3": 12 }
  spread: Record<string, number>
}

export interface IntervalParts {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}
