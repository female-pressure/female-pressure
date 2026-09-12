import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const CreateAccountExpiredEmail = (
  greetingName: string,
  joinLink: string,
  linkValidity: string
): Email => ({
  subject: "your create account link has expired",
  body: `${greeting(greetingName)}

the create account link we sent you ${linkValidity} ago has expired and is no longer valid.

if you still wish to join the female:pressure network, please start the process again here:
${joinLink}

${MACHINE_SIGNOFF}
`,
  footer,
})

export { CreateAccountExpiredEmail }
