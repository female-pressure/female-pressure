"use server"

import { auth } from "../../../app/auth"
import {
  changePasswordSchema,
  emailAddressValidator,
  fieldValidators,
  subscribeToMailingListSchema,
} from "../../../lib/zod"
import {
  checkCurrentPassword,
  updateCurrentPassword,
} from "../../../db/models/authModel"
import { setSubscribeToMailinglist } from "../../../db/models/memberModel"

export async function updateDisplayName(state: unknown, formData: FormData) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
  }

  const displayName = formData.get("displayName") as string

  // Validate display name
  const validationResult = fieldValidators.displayName.safeParse(displayName)
  if (!validationResult.success) {
    return {
      errors: {
        displayName: [
          validationResult.error.issues[0]?.message || "Invalid display name",
        ],
      },
    }
  }

  // TODO: Implement display name update logic
  // Simulate success
  return { success: true }
}

export async function updateEmail(formData: FormData) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
  }

  const email = formData.get("email") as string

  // Validate email
  const validationResult = emailAddressValidator.safeParse(email)
  if (!validationResult.success) {
    return {
      message:
        validationResult.error.issues[0]?.message || "Invalid email address.",
    }
  }

  // TODO: Implement email update logic
  // Simulate success
  return { message: "verification link sent to " + email }
}

export async function changePassword(state: unknown, formData: FormData) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
  }

  const memberId = session.user.memberid
  const validatedFields = changePasswordSchema.safeParse(
    Object.fromEntries(formData)
  )

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { currentPassword, newPassword } = validatedFields.data

  const currentPasswordCheck = await checkCurrentPassword(
    memberId,
    currentPassword
  )
  if (!currentPasswordCheck) {
    return {
      success: false,
      errors: { currentPassword: ["current password is not correct."] },
    }
  }

  if (await updateCurrentPassword(memberId, currentPassword, newPassword)) {
    return {
      success: true,
    }
  }

  return {
    success: false,
    error: "password could not be updated.",
  }
}

export async function subscribeToMailingList(
  state: unknown,
  formData: FormData
) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
  }

  const memberId = session.user.memberid
  const result = subscribeToMailingListSchema.safeParse(
    Object.fromEntries(formData)
  )
  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || "Invalid email address."
    return {
      success: false,
      errors: {
        email: [errorMessage],
      },
    }
  }

  await setSubscribeToMailinglist(memberId)

  return { success: true }
}

export async function deleteAccount(motive?: string) {
  void motive
  // TODO: Retrieve current user ID/session

  // TODO: Save leave_motive to the members table for the current user
  // Example: await db.members.update({ where: { id: userId }, data: { leave_motive: motive ?? null } })

  // TODO: Implement actual account deletion or deactivation logic here

  // Simulate success
  return { message: "account deletion request submitted.", success: true }
}
