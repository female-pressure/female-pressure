import type DiscloseLevel from "./DiscloseLevel"
import type MemberStatus from "./MemberStatus"
import type { BookingContact } from "./BookingContact"
import type { WebLink } from "./models/webLink"

export type Disclosure = {
  email: DiscloseLevel
  phone: DiscloseLevel
  firstName: DiscloseLevel
  lastName: DiscloseLevel
  nickname: DiscloseLevel
  pronouns: DiscloseLevel
  blurb: DiscloseLevel
}

// a member as the app handles it. memberModel's toMember builds it from a
// MemberRow (src/interfaces/models/members.ts), which keeps the column names.
export interface Member {
  memberId: number
  memberStatus: MemberStatus
  adminStatus: string | null
  invited: string | null
  email: string | null
  emailTobe: string | null
  slug: string
  slugRaw?: string | null
  slugCnt?: number | null
  comment?: string | null
  displayName: string
  firstName: string | null
  lastName: string | null
  nickname: string | null
  greetingName?: string | null
  phone: string | null
  pronouns: string | null
  blurb: string | null
  yearDeceased: number | null
  specialGender: boolean
  genderExplain: string | null
  joinMotive: string | null
  created: string | null
  approved: string | null
  memberSince: string | null
  lastUpdated: string | null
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
