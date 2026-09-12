import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const CreateAccountLinkEmail = (
  greetingName: string,
  createAccountLink: string,
  linkValidity: string
): Email => ({
  subject: "create your account",
  body: `${greeting(greetingName)}

please create your account by clicking the link below:
${createAccountLink}

this link will remain valid for maximum ${linkValidity} and becomes invalid as soon as you have created your account.

${MACHINE_SIGNOFF}
`,
  footer,
})

export { CreateAccountLinkEmail }
