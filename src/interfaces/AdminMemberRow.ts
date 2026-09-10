export interface AdminMemberRow {
  member_id: number
  name: string | null
  display_name: string | null
  profile_slug: string | null
  nickname: string | null
  city: string | null
  country: string | null
  member_status: string
  admin_status: string | null
  invited: string | null
  year_deceased: number | null
  comment: string | null
  email: string | null
  phone: string | null
  pronouns: string | null
  locations: string[]
  location_geo_ids: string[]
  location_country_codes: string[]
  location_continent_codes: string[]
  workfields: string[]
  musicgenres: string[]
  other_names: string[]
  locked_by: string | null
  locked_by_id: number | null
}
