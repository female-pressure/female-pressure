import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const ResetPassword = (
  greetingName: string,
  resetPasswordLink: string,
  linkValidity: string
): Email => ({
  subject: "password reset request for femalepressure.net",
  body: `${greeting(greetingName)}

we received a request to reset your password for femalepressure.net.

you can reset your password by clicking the link below:
${resetPasswordLink}

this link will remain valid for maximum ${linkValidity}.

if you did not request a password reset or no longer wish to change your password, please ignore this email.

${MACHINE_SIGNOFF}
`,
  footer,
})

export default ResetPassword
