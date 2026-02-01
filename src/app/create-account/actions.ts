"use server"

import { createAccount } from "@/db/models/memberApplicationModel"
import { createAccountSchema } from "@/lib/validation/schemas"
import { type z } from "zod"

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

export async function createAccountAction(
  prevState: CreateAccountResult,
  formData: CreateAccountFormData
): Promise<CreateAccountResult> {
  const validatedFields = createAccountSchema.safeParse(formData)

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: "please correct the errors below.",
    }
  }

  try {
    const result = await createAccount(validatedFields.data)
    if (result.isErr()) {
      // eslint-disable-next-line no-console
      console.error(result.error)
      return {
        success: false,
        errors: { form: result.error.map((e) => e.message) },
        message: "there were errors",
      }
    }
    return {
      success: true,
      message:
        "account created successfully. please check your email for verification.",
    }
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return {
      success: false,
      errors: { general: [(error as Error).message] },
      message: "unknown error",
    }
  }
}
