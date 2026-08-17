"use server"

import type FormError from "@/interfaces/FormError"

import { cookies } from "next/headers"

import { auth } from "@/lib/auth-server"
import { SESSION_COOKIE_NAME } from "@/lib/auth-plugin"
import {
  checkCurrentPassword,
  updateCurrentPassword,
} from "@/db/models/authModel"
import {
  deleteMember,
  isRecordLockedByAdmin,
  setSubscribeToMailinglist,
  hasRecentMailingListRequest,
  updateMember,
} from "@/db/models/memberModel"
import { BlockedUntilError, setDisplayName } from "@/db/models/nameModel"
import {
  deleteAllSessionsForMember,
  deleteOtherSessionsForMember,
} from "@/db/models/sessionModel"

import { generateToken, sendVerificationEmail } from "@/lib/emailVerification"
import { fromZodError } from "@/lib/validation"
import { changePasswordSchema } from "@/lib/validation/schemas"
import { recordLockedByAdminError } from "@/lib/validation/errorMessages"
import {
  displayNameValidator,
  emailAddressValidator,
} from "@/lib/validation/validators"

export async function updateDisplayName(state: unknown, formData: FormData) {
  const session = await auth()
  if (!session?.user.memberId) {
    return { success: false, error: "not logged in" }
  }

  const displayName = formData.get("display_name")
  const memberId = session.user.memberId

  if (await isRecordLockedByAdmin(memberId)) {
    return { success: false, error: recordLockedByAdminError }
  }

  const { data, error, success } = displayNameValidator.safeParse(displayName)

  if (!success) {
    return {
      success: false,
      errors: {
        display_name: [error.flatten().fieldErrors],
      },
    }
  }

  const result = await setDisplayName(memberId, data)
  if (result.isErr()) {
    if (result.error instanceof BlockedUntilError) {
      return {
        success: false,
        errors: { display_name: [result.error.message] },
      }
    }
    return {
      success: false,
      error: "display name could not be updated",
    }
  }

  return { profile: result.value, success: true }
}

export async function requestEmailChange(
  state: { message?: string; errors?: FormError },
  formData: FormData
) {
  const session = await auth()
  if (!session?.user.memberId) {
    return { error: "not logged in" }
  }

  const { memberId } = session.user

  if (await isRecordLockedByAdmin(memberId)) {
    return { error: recordLockedByAdminError }
  }

  const currentEmail = session.user.email
  const email = formData.get("email") as string
  const greetingName = formData.get("greeting-name") as string

  if (
    typeof currentEmail === "string" &&
    currentEmail.toLowerCase() === email.toLowerCase()
  ) {
    return {
      errors: { email: ["email address is the same as your current one"] },
    }
  }

  const result = emailAddressValidator.safeParse(email)
  if (!result.success) {
    return fromZodError(result.error)
  }

  let token
  {
    const result = await generateToken(memberId, email)
    if (result.isErr()) {
      return {
        errors: { email: [result.error.message] },
      }
    }
    token = result.value
  }

  {
    const result = await sendVerificationEmail(email, greetingName, token)
    if (result.isErr()) {
      return {
        error: result.error.message,
      }
    }
  }

  return { success: true, message: "verification link sent to " + email }
}

export async function changePassword(state: unknown, formData: FormData) {
  const session = await auth()
  if (!session?.user.memberId) {
    return { error: "not logged in" }
  }

  const { memberId } = session.user

  const result = changePasswordSchema.safeParse(Object.fromEntries(formData))

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    }
  }

  const { currentPassword, newPassword } = result.data

  const currentPasswordCheck = await checkCurrentPassword(
    memberId,
    currentPassword
  )
  if (!currentPasswordCheck) {
    return {
      success: false,
      errors: { currentPassword: ["current password is not correct"] },
    }
  }

  if (await updateCurrentPassword(memberId, currentPassword, newPassword)) {
    // a password change revokes every other device, so a session someone else
    // still holds does not outlive the old password. the acting device keeps
    // its session and stays logged in.
    const currentToken = (await cookies()).get(SESSION_COOKIE_NAME)?.value
    if (currentToken) {
      await deleteOtherSessionsForMember(memberId, currentToken)
    } else {
      await deleteAllSessionsForMember(memberId)
    }

    return {
      success: true,
    }
  }

  return {
    success: false,
    error: "password could not be updated",
  }
}

export async function subscribeToMailingList() {
  const session = await auth()
  if (!session?.user.memberId) {
    return { error: "not logged in" }
  }

  const { memberId } = session.user

  if (await isRecordLockedByAdmin(memberId)) {
    return { warning: recordLockedByAdminError }
  }

  if (await hasRecentMailingListRequest(memberId)) {
    return {
      warning:
        "your previous subscription request has already been registered. please allow a few days for our team to process it.",
    }
  }

  await setSubscribeToMailinglist(memberId)

  return { success: true }
}

export async function deleteAccount(state: unknown, formData: FormData) {
  const session = await auth()
  if (!session?.user.memberId) {
    return { error: "not logged in" }
  }

  const { memberId } = session.user
  const motive = (formData.get("leaveMotive") as string | null) ?? null

  if (motive) {
    const updateResult = await updateMember(memberId, { leave_motive: motive })
    if (!updateResult) {
      return {
        error: "motive could not be stored",
      }
    }
  }

  await deleteAllSessionsForMember(memberId)
  const result = await deleteMember(memberId)
  if (!result) {
    return {
      error: "member could not be deleted",
    }
  }

  return { success: true }
}
