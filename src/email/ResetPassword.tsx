import type Email from "@/interfaces/Email"

import footer from "./footer"

const ResetPassword = (resetPasswordLink: string): Email => ({
  subject: "reset your password",
  body: `${resetPasswordLink}`,
  footer,
})

export default ResetPassword
