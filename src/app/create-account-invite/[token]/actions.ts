"use server"

import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"
import { type z } from "zod"

import { createAdminOnlyAccount } from "@/db/models/memberApplicationModel"
import { inviteCreateAccountSchema } from "@/lib/validation/schemas"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import { decodeToken } from "@/lib/verifyToken"
import {
  unsavedChangesError,
  outlinedFields,
  refusedRows,
} from "@/lib/validation/databaseErrors"

export type InviteAccountResult =
  | { success: true }
  | {
      success: false
      errors: Record<string, string[]>
      refusedRow?: Record<string, number>
    }

type InviteCreateAccountFormData = z.input<typeof inviteCreateAccountSchema>

export async function submitInviteAccount(
  prevState: InviteAccountResult,
  formData: InviteCreateAccountFormData
): Promise<InviteAccountResult> {
  const parsed = inviteCreateAccountSchema.safeParse(formData)
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors }
  }

  const { token, ...data } = parsed.data

  const limitErrors = checkCatalogLimits(data, await getMaxCatalog())
  if (Object.keys(limitErrors).length > 0) {
    return { success: false, errors: limitErrors }
  }

  let decrypted: VerifyEmailMember | null
  try {
    decrypted = decodeToken<VerifyEmailMember>(token)
  } catch {
    decrypted = null
  }
  if (!decrypted || !decrypted.memberId || !decrypted.randomString) {
    return { success: false, errors: { general: ["invalid or expired link"] } }
  }

  try {
    const result = await createAdminOnlyAccount(
      decrypted.memberId,
      decrypted.randomString,
      data
    )
    if (result.isErr()) {
      const refusedRow = refusedRows(
        result.error,
        inviteCreateAccountSchema.shape
      )
      return {
        success: false,
        errors: {
          form: result.error.map((e) => e.message),
          ...outlinedFields(result.error, inviteCreateAccountSchema.shape),
        },
        ...(refusedRow && { refusedRow }),
      }
    }
    return { success: true }
  } catch (error: unknown) {
    return {
      success: false,
      errors: { general: [unsavedChangesError(error)] },
    }
  }
}
