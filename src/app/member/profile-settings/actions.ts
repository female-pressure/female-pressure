"use server"

import type { Member } from "@/interfaces/models/members"

import { auth } from "@/app/auth"
import { updateMemberProfile } from "../../../db/models/memberModel"
import { memberProfileSettingsSchema } from "../../../lib/zod"

export async function update(
  profileData: Member
  //prevState: { errors?: Array<string>; success?: string }
) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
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
    return { success: true, errors: undefined, profile: result }
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return { success: false, error: (error as Error).message }
  }
}
