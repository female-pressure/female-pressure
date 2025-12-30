"use server"

import type FormError from "../../../interfaces/FormError"

import { BlockedUntilError, getSlugPreview } from "../../../db/models/nameModel"

export async function slugPreview(
  memberId: number,
  displayName: string
): Promise<[string, FormError | null]> {
  const [slug, blockedUntil] = await getSlugPreview(
    memberId.toString(),
    displayName.trim()
  )
  const error = blockedUntil
    ? { displayName: [new BlockedUntilError(blockedUntil).message] }
    : null
  return [slug, error]
}
