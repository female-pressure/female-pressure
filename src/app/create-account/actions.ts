"use server"

import {
  unsavedChangesError,
  outlinedFields,
  refusedRows,
} from "@/lib/validation/databaseErrors"
import {
  AccountLinkInvalidError,
  createAccount,
} from "@/db/models/memberApplicationModel"
import { createAccountSchema } from "@/lib/validation/schemas"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import { type z } from "zod"

export type CreateAccountResult =
  | { success: true }
  | {
      success: false
      errors: Record<string, string[]>
      refusedRow?: Record<string, number>
      linkLost?: true
    }

type CreateAccountFormData = z.input<typeof createAccountSchema>

export async function createAccountAction(
  prevState: CreateAccountResult,
  formData: CreateAccountFormData
): Promise<CreateAccountResult> {
  const validatedFields = createAccountSchema.safeParse(formData)

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  if (!validatedFields.data.token) {
    return {
      success: false,
      errors: { general: ["no token provided"] },
    }
  }

  const limitErrors = checkCatalogLimits(
    validatedFields.data,
    await getMaxCatalog()
  )
  if (Object.keys(limitErrors).length > 0) {
    return { success: false, errors: limitErrors }
  }

  try {
    const result = await createAccount(validatedFields.data)
    if (result.isErr()) {
      if (result.error.some((e) => e instanceof AccountLinkInvalidError)) {
        return { success: false, errors: {}, linkLost: true }
      }
      const refusedRow = refusedRows(result.error, createAccountSchema.shape)
      return {
        success: false,
        errors: {
          form: result.error.map((e) => e.message),
          ...outlinedFields(result.error, createAccountSchema.shape),
        },
        ...(refusedRow && { refusedRow }),
      }
    }
    return {
      success: true,
    }
  } catch (error: unknown) {
    return {
      success: false,
      errors: { general: [unsavedChangesError(error)] },
    }
  }
}
