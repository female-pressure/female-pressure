"use server"

import { BlockedUntilError, getSlugPreview } from "../../../db/models/nameModel"

export async function slugPreview(
  memberId: number,
  displayName: string
): Promise<[string, BlockedUntilError | null]> {
  const [slug, blockedUntil] = await getSlugPreview(
    memberId.toString(),
    displayName
  )
  const error = blockedUntil ? new BlockedUntilError(blockedUntil) : null
  return [slug, error]
}
