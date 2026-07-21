// The account-creation link is the one part of this email that MUST always be
// present and correct. To make that impossible to get wrong, the link, the
// instruction line that introduces it and the validity notice are composed
// here and are NOT part of the admin-editable text. Admins only edit the intro
// (welcome) and the outro (closing / personal note); everything else is
// assembled by composeAcceptEmail(). This module is imported by both the admin
// UI (for the live preview) and the send endpoint, so the preview and the sent
// email can never drift apart.

// Editable defaults shown in the admin panel.
export const ACCEPT_INTRO_DEFAULT =
  "thank you very much for your application and welcome to our network!"

export const ACCEPT_OUTRO_DEFAULT = `once your account is created, you will be able to complete your profile on the female:pressure website.

all the best,
your f:p admin squad`

// Fixed, non-editable pieces.
export const ACCEPT_LINK_INSTRUCTION =
  "please create your account using the link below:"

// Placeholder shown in the admin preview where the real link is injected on send.
export const LINK_PLACEHOLDER = "[create account link]"

export const greeting = (firstName: string): string => `dear ${firstName},`

export const acceptValidityLine = (validity: string): string =>
  `this link will remain valid for ${validity}.`

interface ComposeAcceptEmailInput {
  firstName: string
  intro: string
  outro: string
  link: string
  validity: string
}

// Assemble the final email body. The greeting, the instruction+link block and
// the validity line are always included in this fixed order; only `intro` and
// `outro` come from the admin. Empty admin segments are dropped so the spacing
// stays clean.
export const composeAcceptEmail = ({
  firstName,
  intro,
  outro,
  link,
  validity,
}: ComposeAcceptEmailInput): string => {
  const blocks = [
    greeting(firstName),
    intro.trim(),
    `${ACCEPT_LINK_INSTRUCTION}\n${link}`,
    acceptValidityLine(validity),
    outro.trim(),
  ].filter((block) => block.length > 0)

  return blocks.join("\n\n")
}
