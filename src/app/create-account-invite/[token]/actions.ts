"use server"

import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"
import { type z } from "zod"

import { createAdminOnlyAccount } from "@/db/models/memberApplicationModel"
import { inviteCreateAccountSchema } from "@/lib/validation/schemas"
import { decryptObject } from "@/lib/crypto"

export type InviteAccountResult =
  | { success: true }
  | { success: false; errors: Record<string, string[]> }

export type InviteCreateAccountFormData = z.input<
  typeof inviteCreateAccountSchema
>

export async function submitInviteAccount(
  prevState: InviteAccountResult,
  formData: InviteCreateAccountFormData
): Promise<InviteAccountResult> {
  const parsed = inviteCreateAccountSchema.safeParse(formData)
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors }
  }

  const { token, ...data } = parsed.data

  let decrypted: VerifyEmailMember | null
  try {
    decrypted = decryptObject<VerifyEmailMember>(
      Buffer.from(token, "base64").toString("ascii")
    )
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
      return {
        success: false,
        errors: { form: result.error.map((e) => e.message) },
      }
    }
    return { success: true }
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return { success: false, errors: { general: [(error as Error).message] } }
  }
}
