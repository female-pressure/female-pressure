"use server"

import { getSlugPreview } from "../../../db/models/nameModel"

export async function slugPreview(memberId: number, displayName: string) {
  if (!displayName) {
    return null
  }
  const [slug] = await getSlugPreview(memberId.toString(), displayName)
  return slug
}
