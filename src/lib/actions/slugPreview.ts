"use server"

import type FormError from "@/interfaces/FormError"

import { BlockedUntilError, getSlugPreview } from "@/db/models/nameModel"
import { checkAccountHash } from "@/db/models/memberApplicationModel"
import { auth } from "@/lib/auth-server"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"
import {
  accountLinkExpiredError,
  accountLinkInvalidError,
} from "@/lib/validation/errorMessages"

type Preview = [string, FormError | null, string | null]

const refused = (message: string): Preview => [
  "",
  { displayName: [message] },
  null,
]

// runs while the name is typed, so it must not throw: the error slot is what
// the field renders
async function preview(
  memberId: string,
  displayName: string
): Promise<Preview> {
  try {
    const [slug, blockedUntil, slugCount] = await getSlugPreview(
      memberId,
      displayName.trim()
    )
    const error = blockedUntil
      ? { displayName: [new BlockedUntilError(blockedUntil).message] }
      : null
    const notice =
      slugCount !== null
        ? "your display name results in a profile url that’s already taken, so we added a number to make it unique."
        : null
    return [slug, error, notice]
  } catch (error) {
    return refused(genericDatabaseError(error))
  }
}

// the logged-in member's own preview
export async function slugPreview(displayName: string): Promise<Preview> {
  const session = await auth()
  if (!session?.user.memberId) {
    return refused("not logged in")
  }
  return preview(String(session.user.memberId), displayName)
}

// create account: the link, not a session, says who it is
export async function slugPreviewForToken(
  token: string,
  displayName: string
): Promise<Preview> {
  try {
    const account = await checkAccountHash(token)
    if (!account) {
      return refused(accountLinkInvalidError)
    }
    if (account.expired) {
      return refused(accountLinkExpiredError)
    }
    return preview(String(account.memberId), displayName)
  } catch (error) {
    return refused(genericDatabaseError(error))
  }
}
