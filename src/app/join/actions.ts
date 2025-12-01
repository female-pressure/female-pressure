"use server"

import { joinFormSchema } from "@/lib/validation/schemas"
import { checkEmailExists } from "@/db/models/authModel"
import { ZodError } from "zod"

export async function submitJoinForm(formData: unknown) {
  // First, try to validate the form data
  const clientErrors: { [key: string]: string } = {}

  try {
    joinFormSchema.parse(formData)
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors
      // Convert array errors to single strings for compatibility
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          clientErrors[key] = messages[0]
        }
      })
    }
  }

  // Extract email from form data (even if validation failed)
  const email = (formData as Record<string, unknown>)?.email as string

  // Check for duplicate email regardless of other validation errors
  const serverErrors: { [key: string]: string } = {}
  if (email) {
    const emailExists = await checkEmailExists(email)

    if (emailExists) {
      serverErrors.email =
        "sorry, this email is already associated with a member account. please double check, perhaps you already have an entry in our database. if not, please choose a different address."
    }
  }

  // Combine client and server errors
  const allErrors = { ...clientErrors, ...serverErrors }

  // If there are any errors, return them
  if (Object.keys(allErrors).length > 0) {
    return {
      success: false,
      errors: allErrors,
      message: "please correct the errors below.",
    }
  }

  // If no errors, proceed with success
  // TODO: Implement the logic to submit the form data to the database

  return {
    success: true,
    message:
      "application submitted successfully. please check your email for verification.",
  }
}
