// the decline form's three variants; a plain delete leaves it null
export type DeclineType = "standard" | "duplicate" | "possible_duplicate"

export type DeclinedApplication = {
  ts: Date
  member_id: number
  created: Date | null
  first_name: string | null
  last_name: string | null
  display_name: string | null
  email: string | null
  web_link: string | null
  special_gender: boolean | null
  gender_explain: string | null
  join_motive: string | null
  workfields: string[] | null
  comment: string | null
  decline_type: DeclineType | null
  admin_id: number
  declined_by_name: string | null
}
