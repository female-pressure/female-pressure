import type MemberStatus from "../MemberStatus"
import type { BookingContact } from "../BookingContact"
import type { Disclosure } from "../Member"
import type { WebLink } from "./webLink"

type Restricted<T> = T | null

// a member row as the member queries return it: top-level keys are column names.
// the nested objects (locations, booking, disclose, links) are built as json in
// the query, with app names. only memberModel reads this; the app gets a Member
// (src/interfaces/Member.ts) through toMember.
export interface MemberRow {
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
  // null only on the admin path: fetchAdminMemberById also serves applicants
  locations: Array<{ name: string; geoId: string }> | null
  aliases: string[] | null
  bands: string[] | null
  affiliations: Array<{ name: string; url: string | null }> | null
  links: WebLink[] | null
  booking: BookingContact[] | null
  genres: string[] | null
  workfields: string[]
  disclose: Disclosure
}

export interface MemberProfileData {
  name: string
  slug: string
  is_bookmarked: boolean | null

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
