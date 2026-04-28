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

export type MailingListRequest = {
  request: Date
  member_id: number
  greeting_name: string
  display_name: string | null
  email_address: string | null
  done: Date | null
}

export type DeletedProfile = {
  ts: Date
  member_id: number
  greeting_name: string | null
  display_name: string | null
  email_address: string | null
}
