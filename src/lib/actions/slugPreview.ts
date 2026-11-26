"use server"

import type SlugPreview from "@/interfaces/SlugPreview"

import {
  AliasNameError,
  BlockedUntilError,
  getSlugPreview,
  isMemberAlias,
} from "@/db/models/nameModel"
import { checkAccountHash } from "@/db/models/memberApplicationModel"
import { auth } from "@/lib/auth-server"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"
import { accountLinkExpiredError } from "@/lib/validation/errorMessages"

const refused = (error: string): SlugPreview => ({
  slug: "",
  notice: null,
  error,
  displayNameError: null,
})

// runs while the name is typed, so it must not throw
async function preview(
  memberId: string,
  displayName: string
): Promise<SlugPreview> {
  try {
    if (await isMemberAlias(memberId, displayName)) {
      return {
        slug: "",
        notice: null,
        error: null,
        displayNameError: new AliasNameError().message,
      }
    }
    const [slug, blockedUntil, slugCount] = await getSlugPreview(
      memberId,
      displayName.trim()
    )
    const notice =
      slugCount !== null
        ? "your display name results in a profile url that’s already taken, so we added a number to make it unique."
        : null
    return {
      slug,
      notice,
      error: null,
      displayNameError: blockedUntil
        ? new BlockedUntilError(blockedUntil).message
        : null,
    }
  } catch (error) {
    return refused(genericDatabaseError(error))
  }
}

// the logged-in member's own preview
export async function slugPreview(displayName: string): Promise<SlugPreview> {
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
): Promise<SlugPreview> {
  try {
    const account = await checkAccountHash(token)
    if (!account) {
      return {
        slug: "",
        notice: null,
        error: null,
        displayNameError: null,
        linkLost: true,
      }
    }
    if (account.expired) {
      return refused(accountLinkExpiredError)
    }
    return preview(String(account.memberId), displayName)
  } catch (error) {
    return refused(genericDatabaseError(error))
  }
}
