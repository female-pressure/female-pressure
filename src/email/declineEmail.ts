// The links are fixed here so an admin cannot break them; admins write only the
// intro and outro. Preview and send both use this, so they cannot drift apart.

import { buildUrl } from "@/lib/app"
import { ADMIN_SIGNOFF } from "./signature"

// Editable defaults shown in the admin panel.
export const DECLINE_DUP_INTRO_DEFAULT = `thank you for your application! it looks like you may already have a profile with female:pressure, so we haven’t created a new one to avoid a duplicate entry.

if you’ve been part of the network before, you likely already have a profile. instead of applying again, you can:`

export const DECLINE_DUP_OUTRO_DEFAULT = `if you don’t have a profile yet and think this is a mistake, please reply to info@femalepressure.net and we’ll gladly sort it out with you.

${ADMIN_SIGNOFF}`

// Fixed link block: the admin preview shows the placeholders, the real URLs
// replace them on send.
export const DECLINE_LINK_PLACEHOLDERS = `log in: [login]
reset your password: [reset password]
search for your profile: [member search]`

const declineLinks = (): string =>
  `log in: ${buildUrl("member/login")}
reset your password: ${buildUrl("member/forgot-password")}
search for your profile: ${buildUrl("search")}`

interface ComposeDeclineDuplicateEmailInput {
  intro: string
  outro: string
}

// Empty admin segments are dropped so the spacing stays clean.
export const composeDeclineDuplicateEmail = ({
  intro,
  outro,
}: ComposeDeclineDuplicateEmailInput): string => {
  const blocks = [intro.trim(), declineLinks(), outro.trim()].filter(
    (block) => block.length > 0
  )

  return blocks.join("\n\n")
}
