"use server"

import type FormError from "@/interfaces/FormError"

import { BlockedUntilError, getSlugPreview } from "@/db/models/nameModel"

export async function slugPreview(
  memberId: number,
  displayName: string
): Promise<[string, FormError | null, string | null]> {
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
}
