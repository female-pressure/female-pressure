"use server"

import { auth } from "../../../app/auth"
import { changePasswordSchema } from "../../../lib/zod"
import {
  checkCurrentPassword,
  updateCurrentPassword,
} from "../../../db/models/authModel"

export async function updateDisplayName(state: unknown, formData: FormData) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
  }

  const displayName = formData.get("displayName")
  // TODO: Implement display name update logic
  if (!displayName) {
    return { errors: [{ displayName: "display name is required." }] }
  }
  // Simulate success
  return { success: true }
}

export async function updateEmail(formData: FormData) {
  const session = await auth()
  if (!session?.user.memberid) {
    return { error: "Not logged in" }
  }

  const email = formData.get("email")
  // TODO: Implement email update logic
  if (!email) {
    return { message: "your email is required." }
  }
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

export async function subscribeToMailingList(formData: FormData) {
  const email = formData.get("email")
  // TODO: Implement mailing list subscription logic
  if (!email) {
    return { message: "email address is required." }
  }
  // Simulate success
  return { message: "subscription request sent to the admins." }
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
