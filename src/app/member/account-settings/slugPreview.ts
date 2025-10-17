"use server"

import { getSlugPreview } from "../../../db/models/memberModel"

export async function slugPreview(displayName: string) {
  if (displayName) {
    return await getSlugPreview(displayName)
  } else {
    return null
  }
}
