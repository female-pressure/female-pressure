import type Email from "@/interfaces/Email"
import footer from "./footer"

const CreateAccountLinkEmail = (
  greetingName: string,
  createAccountLink: string,
  linkValidity: string
): Email => ({
  subject: "create your account",
  body: `dear ${greetingName},

please create your account by clicking the link below:
${createAccountLink}

this link will remain valid for maximum ${linkValidity} and becomes invalid as soon as you have created your account.


best wishes,
machine@femalepressure.net
`,
  footer,
})

export { CreateAccountLinkEmail }
