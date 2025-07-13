"use server"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { Member } from "@/interfaces/models/members"

export async function updateProfile(formData: FormData) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const data = Object.fromEntries(formData.entries())
  // Here you would typically make your API call to update the profile
  // For now, we'll just simulate a delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return { success: true }
}
