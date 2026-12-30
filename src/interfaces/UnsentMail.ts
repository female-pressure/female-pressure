import type { EmailAddress } from "./Email"

/** a mail the server could not send, for the admin to send by hand */
interface UnsentMail {
  to: EmailAddress
  subject: string
  body: string
}

export default UnsentMail
