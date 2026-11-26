// The account-creation link, its instruction and the validity notice are fixed
// here so they are always there and correct; admins write only the welcome and
// the closing. Preview and send both use this, so they cannot drift apart.

import { ADMIN_SIGNOFF } from "./signature"

// Editable defaults shown in the admin panel.
export const APPROVE_INTRO_DEFAULT =
  "thank you very much for your application. it has been approved!"

export const APPROVE_OUTRO_DEFAULT = `once your account is created, you can complete your profile.

${ADMIN_SIGNOFF}`

// Fixed, non-editable pieces.
export const APPROVE_LINK_INSTRUCTION =
  "please create your account using the link below to become a member. until then, you are not listed on the female:pressure website."

// Placeholder shown in the admin preview where the real link is injected on send.
export const LINK_PLACEHOLDER = "[create account link]"

export const approveValidityLine = (validity: string): string =>
  `this link will remain valid for maximum ${validity} and becomes invalid as soon as you have created your account.`

interface ComposeApproveEmailInput {
  intro: string
  outro: string
  link: string
  validity: string
}

// Empty admin segments are dropped so the spacing stays clean.
export const composeApproveEmail = ({
  intro,
  outro,
  link,
  validity,
}: ComposeApproveEmailInput): string => {
  const blocks = [
    intro.trim(),
    `${APPROVE_LINK_INSTRUCTION}\n${link}`,
    approveValidityLine(validity),
    outro.trim(),
  ].filter((block) => block.length > 0)

  return blocks.join("\n\n")
}
