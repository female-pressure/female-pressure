"use server"

import { getSlugPreview } from "../../../db/models/memberModel"

export async function slugPreview(memberId: number, displayName: string) {
  if (displayName) {
    return await getSlugPreview(memberId, displayName)
  } else {
    return null
  }
}
