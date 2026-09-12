import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const VerifyMemberEmailFactory = (
  greetingName: string,
  verifyEmailLink: string,
  linkValidity: string
): Email => ({
  subject: "verify your email address",
  body: `${greeting(greetingName)}

we need to verify your email address before you can access your account on femalepressure.net.

please verify your address by clicking the link below:
${verifyEmailLink}

this link will remain valid for maximum ${linkValidity}.

${MACHINE_SIGNOFF}
`,
  footer,
})

const VerifyApplicantEmailFactory = (
  greetingName: string,
  verifyEmailLink: string,
  linkValidity: string
): Email => ({
  subject: "verify your email address",
  body: `${greeting(greetingName)}

we need to verify your email address before we can review your application.

please verify your address by clicking the link below:
${verifyEmailLink}

this link will remain valid for maximum ${linkValidity}.

${MACHINE_SIGNOFF}
`,
  footer,
})

export { VerifyMemberEmailFactory, VerifyApplicantEmailFactory }
