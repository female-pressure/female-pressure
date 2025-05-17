type Restricted<T> = T | null

export interface Member {
  member_id: number
  email: string
  disclose_email: boolean
  first_name: string
  disclose_first_name: boolean
  last_name: string
  disclose_last_name: boolean
  nickname: string
  disclose_nickname: boolean
  phone: string
  disclose_phone: boolean
  pronouns: string
  disclose_pronouns: boolean
  blurb: string
  year_deceased: number
  special_gender: boolean
  gender_explain: string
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
