// The links are fixed here so an admin cannot break them; admins write only the
// intro and outro. Preview and send both use this, so they cannot drift apart.

import type DuplicateProfile from "@/interfaces/DuplicateProfile"

import { buildUrl } from "@/lib/app"
import { ADMIN_SIGNOFF } from "./signature"

// Editable defaults shown in the admin panel.
export const DECLINE_DUP_INTRO_DEFAULT = `thank you for your application! you already have a profile with female:pressure, so we haven’t created a new one to avoid a duplicate entry:`

export const DECLINE_DUP_OUTRO_DEFAULT = `if you think this is a mistake or if you have trouble logging in, please reply to info@femalepressure.net and we’ll gladly sort it out with you.

${ADMIN_SIGNOFF}`

export const DECLINE_POSSIBLE_INTRO_DEFAULT = `thank you for your application! it looks like you may already have a profile with female:pressure, so we haven’t created a new one to avoid a duplicate entry.

if you’ve been part of the network before, you likely already have a profile. instead of applying again, you can:`

export const DECLINE_POSSIBLE_OUTRO_DEFAULT = `if you don’t have a profile yet and think this is a mistake, please reply to info@femalepressure.net and we’ll gladly sort it out with you.

${ADMIN_SIGNOFF}`

interface LoginLinks {
  login: string
  reset: string
}

// the admin preview shows the placeholders, the real URLs replace them on send
const placeholderLinks: LoginLinks = {
  login: "[login]",
  reset: "[reset password]",
}

const realLinks = (): LoginLinks => ({
  login: buildUrl("member/login"),
  reset: buildUrl("member/forgot-password"),
})

const loginLines = ({ login, reset }: LoginLinks): string =>
  `log in: ${login}
reset your password: ${reset}`

const possibleBlock = (links: LoginLinks, search: string): string =>
  `${loginLines(links)}
search for your profile: ${search}`

export const DECLINE_POSSIBLE_LINK_PLACEHOLDERS = possibleBlock(
  placeholderLinks,
  "[member search]"
)

const profileUrl = (slug: string): string => buildUrl(`p/${slug}`)

const duplicateBlock = (
  { slug, memberSinceYear }: DuplicateProfile,
  links: LoginLinks
): string =>
  `${profileUrl(slug)}
you have been a network member since ${memberSinceYear}.

instead of applying again, you can:
${loginLines(links)}`

export const declineDuplicatePreview = (profile: DuplicateProfile): string =>
  duplicateBlock(profile, placeholderLinks)

// Empty admin segments are dropped so the spacing stays clean.
const joinBlocks = (blocks: string[], separator: string): string =>
  blocks.filter((block) => block.length > 0).join(separator)

interface ComposeDeclineDuplicateEmailInput {
  intro: string
  outro: string
  profile: DuplicateProfile
}

// the intro leads straight into the profile link, without a blank line
export const composeDeclineDuplicateEmail = ({
  intro,
  outro,
  profile,
}: ComposeDeclineDuplicateEmailInput): string =>
  joinBlocks(
    [
      joinBlocks([intro.trim(), duplicateBlock(profile, realLinks())], "\n"),
      outro.trim(),
    ],
    "\n\n"
  )

interface ComposeDeclinePossibleDuplicateEmailInput {
  intro: string
  outro: string
}

export const composeDeclinePossibleDuplicateEmail = ({
  intro,
  outro,
}: ComposeDeclinePossibleDuplicateEmailInput): string =>
  joinBlocks(
    [
      intro.trim(),
      possibleBlock(realLinks(), buildUrl("search")),
      outro.trim(),
    ],
    "\n\n"
  )
