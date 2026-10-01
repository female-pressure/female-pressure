import type Email from "@/interfaces/Email"
import footer from "./footer"
import { ADMIN_SIGNOFF, greeting } from "./signature"

// Revokes an approval given by mistake, to someone already welcomed, hence the
// careful, apologetic frame. The frame is exported so the modal can show that
// the required reason is only the middle paragraph, with no greeting of its own.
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
