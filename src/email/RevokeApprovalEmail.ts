import type Email from "@/interfaces/Email"
import footer from "./footer"

// Sent when an admin revokes an approval that was issued by mistake. This goes
// to someone who already received a "welcome to our network!" message, so the
// frame here is deliberately careful and apologetic; the admin-written `reason`
// explains the specific situation and is required by the calling action.
//
// The frame pieces are exported so the admin modal can show the exact text the
// reason will sit inside. That preview is important: the reason is ONLY the
// middle paragraph — it must not include its own greeting or sign-off, or the
// sent email would greet and sign off twice.
export const revokeGreeting = (greetingName: string): string =>
  `dear ${greetingName},`

export const REVOKE_EMAIL_INTRO =
  "we're writing to let you know that the approval and account-creation link you recently received were sent in error. we're very sorry for the confusion, and for any disappointment this causes."

export const REVOKE_EMAIL_CLOSING = `the account-creation link previously sent to you is no longer valid.

thank you for your understanding.

all the best,
your f:p admin squad`

const RevokeApprovalEmail = (greetingName: string, reason: string): Email => ({
  subject: "correction regarding your female:pressure application",
  body: `${revokeGreeting(greetingName)}

${REVOKE_EMAIL_INTRO}

${reason}

${REVOKE_EMAIL_CLOSING}`,
  footer,
})

export { RevokeApprovalEmail }
