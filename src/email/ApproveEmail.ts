// The account-creation link is the one part that must always be there and
// correct, so it, its instruction line and the validity notice are composed
// here and cannot be edited: admins write only the welcome and the closing.
// The admin preview and the send endpoint both import this, so what is shown
// and what is sent cannot drift apart.

import { ADMIN_SIGNOFF } from "./signature"

// Editable defaults shown in the admin panel.
export const APPROVE_INTRO_DEFAULT =
  "thank you very much for your application and welcome to our network!"

export const APPROVE_OUTRO_DEFAULT = `once your account is created, you will be able to complete your profile on the female:pressure website.

${ADMIN_SIGNOFF}`

// Fixed, non-editable pieces.
export const APPROVE_LINK_INSTRUCTION =
  "please create your account using the link below:"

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

// Assemble the final email body. The instruction+link block and the validity
// line are always included in this fixed order; only `intro` and `outro` come from the admin.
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
