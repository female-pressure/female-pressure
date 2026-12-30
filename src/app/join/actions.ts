"use server"
import {
  unsavedChangesError,
  outlinedFields,
  refusedRows,
} from "@/lib/validation/databaseErrors"
import { ZodError } from "zod"
import { headers } from "next/headers"

import { findPossibleMemberByEmail } from "@/db/models/authModel"
import {
  createMemberApplication,
  deleteUnverifiedApplicant,
} from "@/db/models/memberApplicationModel"
import { joinFormSchema } from "@/lib/validation/schemas"
import { linkFor, newLinkSecret } from "@/lib/linkToken"
import { sendVerificationEmail } from "@/lib/emailVerification"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"
import { formatDuration } from "@/lib/timeFormat"
import { cleanUpExpired, expiredLink } from "@/lib/expiredLinks"
import { logError } from "@/lib/log"
import { isRateLimited } from "@/lib/rateLimit"
import {
  emailExistsCode,
  emailTakenError,
  tooManyAttemptsError,
} from "@/lib/validation/errorMessages"

// a row whose link has expired goes, as the nightly job would remove it, so the
// address can apply again
async function addressTaken(email: string) {
  const member = await findPossibleMemberByEmail(email)
  if (member === null) {
    return false
  }
  const expired = expiredLink(member, email)
  const freed =
    expired !== null && Boolean(await cleanUpExpired(member, expired))
  return !freed
}

export async function submitJoinForm(formData: unknown) {
  if (isRateLimited(await headers(), "join")) {
    return { success: false, error: tooManyAttemptsError }
  }

  // a text is shown under its field, an empty list only outlines it
  const errors: { [key: string]: string | string[] } = {}
  let data

  try {
    data = joinFormSchema.parse(formData)
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          errors[key] = messages[0]
        }
      })
    }
  }

  // even if validation failed, so the form shows every error at once; then
  // only what the raw input safely gives
  const input = (data ?? formData ?? {}) as {
    email?: unknown
    workfields?: unknown
  }
  const email = typeof input.email === "string" ? input.email : ""
  const workfields = Array.isArray(input.workfields) ? input.workfields : []

  // the join form asks for fewer work fields than a full profile allows, so the
  // join-specific cap replaces the catalog one for this check
  const limits = await getMaxCatalog()
  const limitErrors = checkCatalogLimits(
    { workfields },
    { ...limits, work_fields: limits.join_work_fields }
  )
  Object.entries(limitErrors).forEach(([key, messages]) => {
    errors[key] = messages[0]
  })

  if (email && (await addressTaken(email))) {
    errors.email = emailExistsCode
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    }
  }

  // the hash goes into the new row; the link needs its member id
  const secret = newLinkSecret()
  let memberId
  let token: string

  try {
    const result = await createMemberApplication(data!, secret.hash)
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
    token = linkFor(secret, memberId)
  } catch (error: unknown) {
    return { success: false, error: unsavedChangesError(error) }
  }

  {
    const result = await sendVerificationEmail(
      email,
      data!.firstName,
      token,
      "applicant"
    )
    if (result.isErr()) {
      // if this fails too, the address is free once the link has expired
      await deleteUnverifiedApplicant(memberId).catch(logError)
      return {
        error:
          "the email could not be sent. please submit your application again later.",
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
