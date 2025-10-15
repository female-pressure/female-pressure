"use server"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { Member } from "@/interfaces/models/members"

export async function updateDisplayName(formData: FormData) {
  const displayName = formData.get("displayName")
  // TODO: Implement display name update logic
  if (!displayName) {
    return { message: "display name is required.", success: false }
  }
  // Simulate success
  return { message: "display name changed successfully.", success: true }
}

export async function updateEmail(formData: FormData) {
  const email = formData.get("email")
  // TODO: Implement email update logic
  if (!email) {
    return { message: "your email is required." }
  }
  // Simulate success
  return { message: "verification link sent to " + email }
}

export async function changePassword(formData: FormData) {
  const currentPassword = formData.get("currentPassword")
  const newPassword = formData.get("newPassword")
  const confirmPassword = formData.get("confirmPassword")
  // TODO: Implement password change logic
  if (!currentPassword || !newPassword || !confirmPassword) {
    return { message: "all password fields are required." }
  }
  if (newPassword !== confirmPassword) {
    return { message: "passwords do not match." }
  }
  // Simulate success
  return { message: "password changed successfully." }
}

export async function subscribeToMailingList(formData: FormData) {
  const email = formData.get("email")
  // TODO: Implement mailing list subscription logic
  if (!email) {
    return { message: "email address is required." }
  }
  // Simulate success
  return { message: "successfully subscribed to our mailing list." }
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
