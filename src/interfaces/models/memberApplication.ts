type PossibleDuplicate = {
  member_id: number
  slug: string | null
  display_name: string | null
  matched_on: string[]
  is_legacy: boolean
  member_since_year: number
}

export type JoinRequest = {
  member_id: number
  created: Date
  first_name: string | null
  last_name: string | null
  artist_name?: string | null
  email: string | null
  email_tobe: string | null
  email_verified: string | null
  locked_by: string | null
  locked_by_id: number | null
  special_gender: boolean | null
  gender_explain: string | null
  join_motive: string | null
  web_link: string | null
  workfields: string[] | null
  comment: string | null
  possible_duplicates: PossibleDuplicate[]
}

export type PendingAccount = {
  member_id: number
  created: Date
  account_until: Date
  approved: Date
  first_name: string
  last_name: string
  artist_name: string | null
  special_gender: boolean | null
  email: string
  web_link: string
  workfields: string[]
  join_motive: string | null
  gender_explain: string | null
  comment: string | null
  approved_by: string | null
  locked_by: string | null
  locked_by_id: number | null
}
