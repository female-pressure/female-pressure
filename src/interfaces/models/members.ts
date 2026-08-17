import type DiscloseLevel from "../DiscloseLevel"
import type MemberStatus from "../MemberStatus"

type Restricted<T> = T | null

export type Disclosure = {
  email: DiscloseLevel
  phone: DiscloseLevel
  firstName: DiscloseLevel
  lastName: DiscloseLevel
  nickname: DiscloseLevel
  pronouns: DiscloseLevel
  blurb: DiscloseLevel
}

export interface Member {
  member_id: number
  member_status: MemberStatus
  admin_status: string | null
  invited: string | null
  email: string | null
  email_tobe: string | null
  slug: string
  slug_raw?: string | null
  slug_cnt?: number | null
  comment?: string | null
  display_name: string
  first_name: string | null
  last_name: string | null
  nickname: string | null
  greeting_name?: string | null
  phone: string | null
  pronouns: string | null
  blurb: string | null
  year_deceased: number | null
  special_gender: boolean
  gender_explain: string | null
  join_motive: string | null
  created: string | null
  approved: string | null
  member_since: string | null
  last_updated: string | null
  locations: Array<{ name: string; geo_id: string }>
  aliases: string[] | null
  bands: string[] | null
  affiliations: Array<{ name: string; url: string | null }> | null
  links: Array<{
    url: string
    service: string | null
  }> | null
  booking: BookingContact[] | null
  genres: string[] | null
  workfields: string[]
  disclose: Disclosure
}

export interface BookingContact {
  region: string | null
  name: string | null
  email: string | null
  web_link: string | null
  phone: string | null
}

export interface MemberProfileData {
  name: string
  slug: string
  is_followed: boolean | null

  // potentially restricted fields
  first_name: Restricted<string>
  last_name: Restricted<string>
  nickname: Restricted<string>
  pronouns: Restricted<string>
  blurb: Restricted<string>
  contact: {
    email: Restricted<string>
    phone: Restricted<string>
  }
  // null if deceased
  booking: Restricted<Array<BookingContact>>

  aliases: string[]
  bands: string[]
  location: string[]
  workfields: string[]
  genres: string[]
  affiliations: Array<{ name: string; url: string | null }>
  links: Array<{
    url: string
    service: string
  }>
  year_deceased: number | null
}
