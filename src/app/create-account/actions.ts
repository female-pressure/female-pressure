"use server"

import { createAccountSchema } from "@/lib/validation/schemas"
import { checkEmailExists } from "@/db/models/authModel"
import { type z, ZodError } from "zod"

export type CreateAccountResult =
  | {
      success: true
      message: string
    }
  | {
      success: false
      errors: Record<string, string[]>
      message: string
    }

export type CreateAccountFormData = z.input<typeof createAccountSchema>

export async function createAccount(
  prevState: CreateAccountResult,
  formData: CreateAccountFormData
): Promise<CreateAccountResult> {
  // First, try to validate the form data
  const clientErrors: Record<string, string[]> = {}

  try {
    createAccountSchema.parse(formData)
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors
      // Keep array format for compatibility with form component
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          clientErrors[key] = messages
        }
      })
    }
  }

  // Extract email from form data (even if validation failed)
  const email = formData.email

  // Check for duplicate email regardless of other validation errors
  const serverErrors: Record<string, string[]> = {}
  if (email) {
    const emailExists = await checkEmailExists(email)

    if (emailExists) {
      serverErrors.email = [
        "this email is already linked to a member account.\nplease check if you've joined before. if not, try using a different email address.",
      ]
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
  // TODO: Implement the logic to create the member account in the database

  return {
    success: true,
    message:
      "account created successfully. please check your email for verification.",
  }
}
