import type Email from "@/interfaces/Email"
import footer from "./footer"

const ResetPassword = (resetPasswordLink: string): Email => ({
  subject: "reset your password",
  body: `dear ,
  
we received a request to have your password reset for femalepressure.net.

you can reset your password by clicking this link:
${resetPasswordLink}

the link will expire in 15 minutes.

if you did not request a password reset or do not want to change your password, please disregard this email!

best wishes from your machine@femalepressure.net
`,
  footer,
})

export default ResetPassword
