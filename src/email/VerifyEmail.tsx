import type Email from "@/interfaces/Email"
import footer from "./footer"

const VerifyEmail = (
  greeting_name: string,
  verifyEmailLink: string
): Email => ({
  subject: "verify your email address",
  body: `dear ${greeting_name},

we need to verify your email address before you can access your account on femalepressure.net.

please verify your address by clicking the link below:
${verifyEmailLink}

this link will expire in 60 minutes.

best wishes,
machine@femalepressure.net
`,
  footer,
})

export default VerifyEmail
