"use server"

import { joinFormSchema } from "@/lib/zod"
import { ZodError } from "zod"

export async function submitJoinForm(formData: unknown) {
  try {
    const validatedData = joinFormSchema.parse(formData)
    // TODO: Implement the logic to submit the form data to the database
    // eslint-disable-next-line no-console
    console.log(validatedData)

    return {
      success: true,
      message:
        "Application submitted successfully. Please check your email for verification.",
    }
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors

      // Convert array errors to single strings for compatibility
      const formattedErrors: { [key: string]: string } = {}
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          formattedErrors[key] = messages[0]
        }
      })

      return {
        success: false,
        errors: formattedErrors,
        message: "Please correct the errors below.",
      }
    }

    // Handle other errors
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    }
  }
}
