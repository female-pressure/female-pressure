export type DeletedProfile = {
  ts: Date
  member_id: number
  greeting_name: string | null
  display_name: string | null
  email_address: string | null
  web_link: string | null
  leave_motive: string | null
  comment: string | null
  admin_id: number | null
  deleted_by_name: string | null
}
