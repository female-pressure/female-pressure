"use server"

import type FormError from "@/interfaces/FormError"

import { BlockedUntilError, getSlugPreview } from "@/db/models/nameModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

export async function slugPreview(
  memberId: number,
  displayName: string
): Promise<[string, FormError | null, string | null]> {
  // this runs while the member types, so a failure here must not throw: the
  // tuple's error slot is what the field already renders.
  try {
    const [slug, blockedUntil, slugCount] = await getSlugPreview(
      memberId.toString(),
      displayName.trim()
    )
    const error = blockedUntil
      ? { display_name: [new BlockedUntilError(blockedUntil).message] }
      : null
    const notice =
      slugCount !== null
        ? "your display name results in a profile url that’s already taken, so we added a number to make it unique."
        : null
    return [slug, error, notice]
  } catch (error) {
    return ["", { display_name: [genericDatabaseError(error)] }, null]
  }
}
