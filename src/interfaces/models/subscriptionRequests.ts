export type MailingListRequest = {
  request: Date
  member_id: number
  greeting_name: string
  display_name: string
  profile_slug: string
  email_address: string
  done: Date | null
}
