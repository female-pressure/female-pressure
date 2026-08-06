import type Email from "@/interfaces/Email"
import footer from "./footer"

const VerifyMemberEmailFactory = (
  greetingName: string,
  verifyEmailLink: string,
  linkValidity: string
): Email => ({
  subject: "verify your email address",
  body: `dear ${greetingName},

we need to verify your email address before you can access your account on femalepressure.net.

please verify your address by clicking the link below:
${verifyEmailLink}

this link will remain valid for maximum ${linkValidity}.

best wishes,
machine@femalepressure.net
`,
  footer,
})

const VerifyApplicantEmailFactory = (
  greetingName: string,
  verifyEmailLink: string,
  linkValidity: string
): Email => ({
  subject: "verify your email address",
  body: `dear ${greetingName},

we need to verify your email address before we can review your application.

please verify your address by clicking the link below:
${verifyEmailLink}

this link will remain valid for maximum ${linkValidity}.

best wishes,
machine@femalepressure.net
`,
  footer,
})

export { VerifyMemberEmailFactory, VerifyApplicantEmailFactory }
