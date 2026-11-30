// what the forgot-password page sends instead of telling the status on screen
import type Email from "@/interfaces/Email"
import footer from "./footer"
import { greeting, MACHINE_SIGNOFF } from "./signature"

const SPAM_HINT = "check your spam or junk folder if you can't find the email."

const mail = (greetingName: string, subject: string, text: string): Email => ({
  subject,
  body: `${greeting(greetingName)}

${text}

${MACHINE_SIGNOFF}
`,
  footer,
})

const ApplicationReviewEmail = (greetingName: string) =>
  mail(
    greetingName,
    "your application is being reviewed",
    "your application is being reviewed. we'll email you as soon as an admin has decided."
  )

const FinishApplicationEmail = (greetingName: string, timeLeft: string) =>
  mail(
    greetingName,
    "please finish your application",
    `please finish your application first, using the email verification link we sent you earlier. it's still valid for ${timeLeft}.

${SPAM_HINT}`
  )

const UseInvitationEmail = (greetingName: string, timeLeft: string) =>
  mail(
    greetingName,
    "please use your invitation link",
    `please use the invitation link we sent you earlier. it's still valid for ${timeLeft}.

${SPAM_HINT}`
  )

const CreateAccountFirstEmail = (greetingName: string, timeLeft: string) =>
  mail(
    greetingName,
    "please create your account",
    `please create your account first, using the link we sent you earlier. it's still valid for ${timeLeft}.

${SPAM_HINT}`
  )

const VerifyNewAddressEmail = (greetingName: string) =>
  mail(
    greetingName,
    "please verify your new email address",
    `please verify your new email address first, using the link we sent you earlier, or use your previous email address.

${SPAM_HINT}`
  )

const ApplicationExpiredEmail = (greetingName: string) =>
  mail(
    greetingName,
    "your email verification link has expired",
    "the email verification link we sent you has expired. you're welcome to apply again."
  )

const InvitationExpiredEmail = (greetingName: string) =>
  mail(
    greetingName,
    "your invitation link has expired",
    "sorry, the link to create your account has expired. please ask the admin who invited you for a new one."
  )

const NewAddressExpiredEmail = (greetingName: string) =>
  mail(
    greetingName,
    "the link to verify your new email address has expired",
    "the link to verify your new email address has expired. please log in with your previous email address and change it again in your account settings."
  )

const LegacyResetEmail = (
  greetingName: string,
  link: string,
  validity: string
) =>
  mail(
    greetingName,
    "reset your password",
    `to reset your password, please follow the link below. it takes two steps:
1. enter your username from the old female:pressure website [not an email address]
2. agree to the privacy notice and choose a new password

from then on, you log in with this email address.

${link}

the link is valid for ${validity}.`
  )

export {
  ApplicationExpiredEmail,
  ApplicationReviewEmail,
  CreateAccountFirstEmail,
  FinishApplicationEmail,
  InvitationExpiredEmail,
  LegacyResetEmail,
  NewAddressExpiredEmail,
  UseInvitationEmail,
  VerifyNewAddressEmail,
}
