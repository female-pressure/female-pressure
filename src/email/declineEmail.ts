// The three links in the duplicate-decline email are fixed and composed
// server-side, exactly like the account-creation link in the accept email, so
// an admin can't accidentally edit or break them. Admins only edit the intro
// and the outro; the greeting and the link block are assembled by
// composeDeclineDuplicateEmail(). This module is imported by both the admin UI
// (for the live preview) and the decline endpoint, so the preview and the sent
// email can never drift apart.

import { buildUrl } from "@/lib/app"
import { greeting } from "@/email/acceptEmail"

// Editable defaults shown in the admin panel.
export const DECLINE_DUP_INTRO_DEFAULT = `thank you for your application! it looks like you may already have a profile with female:pressure, so we haven’t created a new one to avoid a duplicate entry.

if you’ve been part of the network before, you likely already have a profile. instead of applying again, you can:`

export const DECLINE_DUP_OUTRO_DEFAULT = `if you don’t have a profile yet and think this is a mistake, please reply to info@femalepressure.net and we’ll gladly sort it out with you.

all the best,
your f:p admin squad`

// Fixed, non-editable link block. The placeholders are shown in the admin
// preview; the real URLs are injected on send by composeDeclineDuplicateEmail().
export const DECLINE_LINK_PLACEHOLDERS = `log in: [login]
reset your password: [reset password]
search for your profile: [member search]`

const declineLinks = (): string =>
  `log in: ${buildUrl("member/login")}
reset your password: ${buildUrl("member/forgot-password")}
search for your profile: ${buildUrl("search")}`

interface ComposeDeclineDuplicateEmailInput {
  firstName: string
  intro: string
  outro: string
}

// Assemble the final email body: greeting, admin intro, the fixed link block
// with the real URLs, then the admin outro. Empty admin segments are dropped so
// the spacing stays clean.
export const composeDeclineDuplicateEmail = ({
  firstName,
  intro,
  outro,
}: ComposeDeclineDuplicateEmailInput): string => {
  const blocks = [
    greeting(firstName),
    intro.trim(),
    declineLinks(),
    outro.trim(),
  ].filter((block) => block.length > 0)

  return blocks.join("\n\n")
}
