export type EmailAddress = string

interface Email {
  subject: string
  body: string
  footer?: string
  replyTo?: EmailAddress
}

export default Email
