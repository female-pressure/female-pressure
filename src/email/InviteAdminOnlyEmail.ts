import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const InviteAdminOnlyEmail = (
  greetingName: string,
  inviteLink: string,
  linkValidity: string
): Email => ({
  subject: "your female:pressure admin invitation",
  body: `${greeting(greetingName)}

you have been invited to join the female:pressure admin team.

to accept, please verify your email address and set up your account by clicking the link below:
${inviteLink}

this link is valid for ${linkValidity} and becomes invalid as soon as you have created your account.

${MACHINE_SIGNOFF}
`,
  footer,
})

export { InviteAdminOnlyEmail }
