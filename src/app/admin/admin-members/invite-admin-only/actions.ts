"use server"

import { ZodError } from "zod"

import { requireSuperadminSession } from "@/lib/auth-server"
import { checkEmailExists } from "@/db/models/authModel"
import { createAdminOnlyInvite } from "@/db/models/memberApplicationModel"
import { inviteAdminOnlySchema } from "@/lib/validation/schemas"
import { createRandomString } from "@/lib/auth"
import { encodeToken } from "@/lib/verifyToken"
import { buildUrl } from "@/lib/app"
import { sendMail } from "@/lib/email"
import { InviteAdminOnlyEmail } from "@/email/InviteAdminOnlyEmail"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import {
  emailExistsCode,
  emailTakenError,
} from "@/lib/validation/errorMessages"
import {
  outlinedFields,
  unsavedChangesError,
} from "@/lib/validation/databaseErrors"
import { logError } from "@/lib/log"

export interface InviteAdminOnlyState {
  success?: boolean
  error?: string
  errors?: Record<string, string>
}

export async function inviteAdminOnly(
  _prevState: InviteAdminOnlyState,
  formData: FormData
): Promise<InviteAdminOnlyState> {
  // only a superadmin may invite; the acting superadmin becomes the row's inviter_id
  const { problem, session } = await requireSuperadminSession()
  if (problem) {
    return { success: false, error: problem }
  }
  const inviterId = session.user.memberId
  if (!inviterId) {
    return { success: false, error: "not authorized" }
  }

  const errors: Record<string, string> = {}
  let data
  try {
    data = inviteAdminOnlySchema.parse({
      email: formData.get("email"),
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      adminStatus: formData.get("adminStatus"),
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
    const result = await createAdminOnlyInvite(data, inviterId, randomString)
    if (result === null) {
      return { success: false, error: "invite could not be created" }
    }
    memberId = result
  } catch (error: unknown) {
    // the database refused what the form let through: flash with a
    // reference and the database's text, plus the field a hint names
    const fields = outlinedFields(
      error instanceof Error ? [error] : [],
      inviteAdminOnlySchema.shape
    )
    return {
      success: false,
      error: `${unsavedChangesError(error)}${
        error instanceof Error ? `\n${error.message}` : ""
      }`,
      errors: Object.fromEntries(
        Object.entries(fields ?? {}).flatMap(([field, messages]) =>
          messages.length > 0
            ? [
                [
                  field,
                  messages[0] === emailTakenError
                    ? emailExistsCode
                    : messages[0],
                ],
              ]
            : []
        )
      ),
    }
  }

  const token = encodeToken({ randomString, memberId })
  // the invite link reuses the existing email-verify redeem route; the redeem
  // handler (6.2) branches invited rows onward to the create-account form
  const inviteLink = buildUrl(`member/verify-email-redeem/${token}`)
  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "invite_verify")
  )

  try {
    await sendMail(
      data.email,
      InviteAdminOnlyEmail(data.firstName, inviteLink, linkValidity)
    )
  } catch (error: unknown) {
    logError(error)
    return {
      success: false,
      error: "invite created but the email could not be sent",
    }
  }

  return { success: true }
}
