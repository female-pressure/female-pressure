"use server"
import {
  unsavedChangesError,
  outlinedFields,
  refusedRows,
} from "@/lib/validation/databaseErrors"
import { ZodError } from "zod"

import { checkEmailExists } from "@/db/models/authModel"
import { createMemberApplication } from "@/db/models/memberApplicationModel"
import { joinFormSchema } from "@/lib/validation/schemas"
import { createRandomString } from "@/lib/auth"
import { encodeToken } from "@/lib/verifyToken"
import { sendVerificationEmail } from "@/lib/emailVerification"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"
import { formatDuration } from "@/lib/timeFormat"
import {
  emailExistsCode,
  emailTakenError,
} from "@/lib/validation/errorMessages"

export async function submitJoinForm(formData: unknown) {
  // a text is shown under its field, an empty list only outlines it
  const errors: { [key: string]: string | string[] } = {}
  let data

  try {
    data = joinFormSchema.parse(formData)
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors
      // Convert array errors to single strings by taking the first message
      // and ignoring subsequent ones
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          errors[key] = messages[0]
        }
      })
    }
  }

  // extract email from form data (even if validation failed)
  const { email } = data!

  // the join form asks for fewer work fields than a full profile allows, so the
  // join-specific cap replaces the catalog one for this check
  const limits = await getMaxCatalog()
  const limitErrors = checkCatalogLimits(data!, {
    ...limits,
    work_fields: limits.join_work_fields,
  })
  Object.entries(limitErrors).forEach(([key, messages]) => {
    errors[key] = messages[0]
  })

  const emailExists = await checkEmailExists(email)
  if (emailExists) {
    errors.email = emailExistsCode
  }

  // if there are any errors, return them now
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    }
  }

  // create member of status applicant and send an email verification to the new
  // members email address

  let memberId: string
  const randomString = createRandomString(64)

  try {
    const result = await createMemberApplication(data!, randomString)
    if (result.isErr()) {
      // a refused value the member can correct shows under its field; anything
      // else is outlined beside the reference code in the flash
      const fields = outlinedFields(result.error, joinFormSchema.shape) ?? {}
      const refusedRow = refusedRows(result.error, joinFormSchema.shape)
      const flash = result.error
        .map((e) => e.message)
        .filter((message) =>
          Object.values(fields).every((shown) => !shown.includes(message))
        )
      return {
        success: false,
        ...(flash.length > 0 && { error: flash.join(", ") }),
        errors: Object.fromEntries(
          Object.entries(fields).map(([field, messages]) => [
            field,
            messages.length > 0
              ? messages[0] === emailTakenError
                ? emailExistsCode
                : messages[0]
              : [],
          ])
        ),
        ...(refusedRow && { refusedRow }),
      }
    }
    memberId = result.value
  } catch (error: unknown) {
    return { success: false, error: unsavedChangesError(error) }
  }

  const token = encodeToken({ randomString, memberId })
  {
    const result = await sendVerificationEmail(
      email,
      data!.firstName,
      token,
      "applicant"
    )
    if (result.isErr()) {
      return {
        error: result.error.message,
      }
    }
  }

  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "email_verify")
  )

  return {
    success: true,
    linkValidity,
  }
}
