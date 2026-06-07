import type Email from "@/interfaces/Email"
import footer from "./footer"

const createAccountLinkEmail = (
  greetingName: string,
  createAccountLink: string
): Email => ({
  subject: "create your account",
  body: `dear ${greetingName},

please create your account by clicking the link below:
${createAccountLink}

this link will remain valid for 7 days.


best wishes,
machine@femalepressure.net
`,
  footer,
})

export { createAccountLinkEmail }
