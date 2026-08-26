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
  interval: string | null
}
