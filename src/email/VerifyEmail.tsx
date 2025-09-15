import type Email from "@/interfaces/Email"
import footer from "./footer"

const VerifyEmail = (greeting_name: string, verifyEmailUrl: string): Email => ({
  subject: "verify your email address",
  body: `dear ${greeting_name},

we need to verify your email address before you can access your account on femalepressure.net.

please verify your address by clicking this link:
${verifyEmailUrl}

the link will expire in 60 minutes.

best wishes from your machine@femalepressure.net
`,
  footer,
})

export default VerifyEmail
