"use server"

import type { Member } from "@/interfaces/models/members"

import { auth } from "@/lib/auth-server"
import { updateMemberProfile } from "@/db/models/memberModel"
import { memberProfileSettingsSchema } from "@/lib/validation/schemas"

export async function update(profileData: Member) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "not logged in" }
  }

  const memberId = session.user.memberid
  const validatedFields = memberProfileSettingsSchema.safeParse(profileData)

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  try {
    const result = await updateMemberProfile(memberId, validatedFields.data)
    if (result.isErr()) {
      return { success: false, error: result.error.map((e) => e.message) }
    }
    return { success: true, profile: result.value }
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return { success: false, error: (error as Error).message }
  }
}
