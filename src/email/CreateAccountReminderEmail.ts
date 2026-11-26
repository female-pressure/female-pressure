import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const CreateAccountReminderEmail = (
  greetingName: string,
  createAccountLink: string,
  linkValidity: string
): Email => ({
  subject: "reminder: create your female:pressure account",
  body: `${greeting(greetingName)}

your application has been approved, but you have not created your account yet. until then, you are not listed on the female:pressure website.

please create your account using the link below to become a member:
${createAccountLink}

this link will remain valid for maximum ${linkValidity} and becomes invalid as soon as you have created your account. the link in our previous email no longer works.

${MACHINE_SIGNOFF}
`,
  footer,
})

export { CreateAccountReminderEmail }
