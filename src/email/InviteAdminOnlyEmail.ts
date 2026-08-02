import type Email from "@/interfaces/Email"
import footer from "./footer"

const InviteAdminOnlyEmail = (
  greetingName: string,
  inviteLink: string,
  linkValidity: string
): Email => ({
  subject: "your female:pressure admin invitation",
  body: `dear ${greetingName},

you have been invited to join the female:pressure admin team.

to accept, please verify your email address and set up your account by clicking the link below:
${inviteLink}

this link is valid for ${linkValidity}.


best wishes,
machine@femalepressure.net
`,
  footer,
})

export { InviteAdminOnlyEmail }
