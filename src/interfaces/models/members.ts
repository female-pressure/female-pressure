type Restricted<T> = T | null

type Disclosure = "public" | "members" | "private"

export interface Member {
  member_id: number
  email: string | null
  slug: string
  display_name: string
  first_name: string | null
  last_name: string | null
  nickname: string | null
  phone: string | null
  pronouns: string | null
  blurb: string | null
  year_deceased: number | null
  special_gender: boolean
  gender_explain: string | null
  locations: Array<{ name: string; geo_id: string }>
  aliases: string[]
  bands: string[]
  affiliations: string[]
  links: Array<{
    url: string
    service: string
  }>
  booking: BookingContact[]
  genres: string[]
  workfields: string[]
  disclose: {
    email: Disclosure
    phone: Disclosure
    firstName: Disclosure
    lastName: Disclosure
    nickname: Disclosure
    pronouns: Disclosure
    blurb: Disclosure
  }
}

export interface BookingContact {
  region: string
  name: string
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
  affiliations: string[]
  links: Array<{
    url: string
    service: string
  }>
  year_deceased: number | null
}
