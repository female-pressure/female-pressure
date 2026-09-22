import type Email from "@/interfaces/Email"
import footer from "./footer"
import { ADMIN_SIGNOFF, greeting } from "./signature"

// Sent when an admin revokes an approval given by mistake — to someone who
// already read "welcome to our network!", which is why the frame is careful
// and apologetic. The admin's `reason` explains the case and is required.
//
// The frame pieces are exported so the modal can show the text the reason will
// sit inside: it is only the middle paragraph, and a greeting or sign-off of
// its own would appear twice in the sent mail.
export const REVOKE_EMAIL_INTRO =
  "we're writing to let you know that the approval and account-creation link you recently received were sent in error. we're very sorry for the confusion, and for any disappointment this causes."

export const REVOKE_EMAIL_CLOSING = `the account-creation link previously sent to you is no longer valid.

thank you for your understanding.

${ADMIN_SIGNOFF}`

const RevokeApprovalEmail = (greetingName: string, reason: string): Email => ({
  subject: "correction regarding your female:pressure application",
  body: `${greeting(greetingName)}

${REVOKE_EMAIL_INTRO}

${reason}

${REVOKE_EMAIL_CLOSING}`,
  footer,
})

export { RevokeApprovalEmail }
