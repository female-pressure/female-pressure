import type Email from "@/interfaces/Email"
import footer from "./footer"
import { ADMIN_SIGNOFF, greeting } from "./signature"

const LoggedOutEmail = (greetingName: string): Email => ({
  subject: "you have been logged out of female:pressure",
  body: `${greeting(greetingName)}

an admin has logged your female:pressure account out on all devices.

your password has not changed, so you can log in again as usual. if this is unexpected and you would like to know why, please write to info@femalepressure.net and we'll explain.

${ADMIN_SIGNOFF}`,
  footer,
})

export { LoggedOutEmail }
