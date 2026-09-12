import type Email from "@/interfaces/Email"
import footer from "./footer"
import { ADMIN_SIGNOFF, greeting } from "./signature"

const InviteRevokedEmail = (greetingName: string): Email => ({
  subject: "regarding your female:pressure admin invitation",
  body: `${greeting(greetingName)}

we're writing to let you know that the admin invitation you recently received was sent in error and is no longer valid. we are very sorry for the confusion and thank you for your understanding.

${ADMIN_SIGNOFF}`,
  footer,
})

export { InviteRevokedEmail }
