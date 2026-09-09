import type Email from "@/interfaces/Email"
import footer from "./footer"

const LoggedOutEmail = (greetingName: string): Email => ({
  subject: "you have been logged out of female:pressure",
  body: `dear ${greetingName},

an admin has logged your female:pressure account out on all devices.

your password has not changed, so you can log in again as usual. if this is unexpected and you would like to know why, please write to info@femalepressure.net and we'll explain.

all the best,
your f:p admin squad`,
  footer,
})

export { LoggedOutEmail }
