import type Email from "@/interfaces/Email"
import footer from "./footer"

const ResetPassword = (resetPasswordLink: string): Email => ({
  subject: "password reset request for femalepressure.net",
  body: `hi,
  
we received a request to reset your password for femalepressure.net.

you can reset your password by clicking the link below:
${resetPasswordLink}

this link will expire in 15 minutes.

if you did not request a password reset or no longer wish to change your password, please ignore this email.

best wishes,
machine@femalepressure.net
`,
  footer,
})

export default ResetPassword
