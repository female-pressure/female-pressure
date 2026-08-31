"use server"

import { genericDatabaseError } from "@/lib/validation/databaseErrors"
import { ZodError } from "zod"

import { auth } from "@/lib/auth-server"
import { checkEmailExists } from "@/db/models/authModel"
import { createAdminOnlyInvite } from "@/db/models/memberApplicationModel"
import { inviteAdminOnlySchema } from "@/lib/validation/schemas"
import { createRandomString } from "@/lib/auth"
import { encryptObject } from "@/lib/crypto"
import { buildUrl } from "@/lib/app"
import { sendMail } from "@/lib/email"
import { InviteAdminOnlyEmail } from "@/email/InviteAdminOnlyEmail"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { emailExistsCode } from "@/lib/validation/errorMessages"

export interface InviteAdminOnlyState {
  success?: boolean
  error?: string
  errors?: Record<string, string>
}

export async function inviteAdminOnly(
  _prevState: InviteAdminOnlyState,
  formData: FormData
): Promise<InviteAdminOnlyState> {
  // only a superadmin may invite; the acting superadmin becomes the row's admin_id
  const session = await auth()
  if (!session?.user || session.user.role !== "superadmin") {
    return { success: false, error: "not authorized" }
  }
  const adminId = session.user.memberId
  if (!adminId) {
    return { success: false, error: "not authorized" }
  }

  const errors: Record<string, string> = {}
  let data
  try {
    data = inviteAdminOnlySchema.parse({
      email: formData.get("email"),
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      admin_status: formData.get("admin_status"),
    })
  } catch (error) {
    if (error instanceof ZodError) {
      for (const [key, messages] of Object.entries(
        error.flatten().fieldErrors
      )) {
        if (Array.isArray(messages) && messages.length > 0) {
          errors[key] = messages[0]
        }
      }
    }
    return { success: false, errors }
  }

  if (await checkEmailExists(data.email)) {
    errors.email = emailExistsCode
    return { success: false, errors }
  }

  const randomString = createRandomString(64)
  let memberId: string
  try {
    const result = await createAdminOnlyInvite(data, adminId, randomString)
    if (result === null) {
      return { success: false, error: "invite could not be created" }
    }
    memberId = result
  } catch (error: unknown) {
    return { success: false, error: genericDatabaseError(error) }
  }

  const token = Buffer.from(encryptObject({ randomString, memberId })).toString(
    "base64"
  )
  // the invite link reuses the existing email-verify redeem route; the redeem
  // handler (6.2) branches invited rows onward to the create-account form
  const inviteLink = buildUrl(`member/verify-email-redeem/${token}`)
  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "invite_verify")
  )

  try {
    await sendMail(
      data.email,
      InviteAdminOnlyEmail(data.first_name, inviteLink, linkValidity)
    )
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return {
      success: false,
      error: "invite created but the email could not be sent",
    }
  }

  return { success: true }
}
