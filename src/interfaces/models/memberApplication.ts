export type JoinRequest = {
  member_id: number
  created: Date
  first_name: string | null
  last_name: string | null
  artist_name?: string | null
  email: string | null
  email_verified: string | null
  locked_by: string | null
  special_gender: boolean | null
  gender_explain: string | null
  join_motive: string | null
  web_link: string | null
  workfields: string[] | null
  comment: string | null
}

export type PendingAccount = {
  member_id: number
  created: Date
  approved: Date | null
  first_name: string | null
  last_name: string | null
  artist_name: string | null
  special_gender: boolean | null
  email: string | null
  web_link: string | null
  workfields: string[] | null
  join_motive: string | null
  gender_explain: string | null
  comment: string | null
  approved_by: string | null
}
