"use server"

import type FormError from "@/interfaces/FormError"

import { auth } from "@/lib/auth-server"
import {
  checkCurrentPassword,
  updateCurrentPassword,
} from "@/db/models/authModel"
import {
  deleteMember,
  isRecordLockedByAdmin,
  setSubscribeToMailinglist,
  hasRecentMailingListRequest,
  updateEmailSpelling,
  updateMember,
} from "@/db/models/memberModel"
import { BlockedUntilError, setDisplayName } from "@/db/models/nameModel"
import {
  deleteAllSessionsForMember,
  deleteOtherSessionsForMember,
} from "@/db/models/sessionModel"

import {
  EmailTakenError,
  generateToken,
  sendVerificationEmail,
} from "@/lib/emailVerification"
import { fromZodError } from "@/lib/validation"
import {
  genericDatabaseError,
  outlinedFields,
  unsavedChangesError,
} from "@/lib/validation/databaseErrors"
import {
  changePasswordSchema,
  leaveMotiveSchema,
} from "@/lib/validation/schemas"
import { profileLockedMessage } from "@/lib/validation/errorMessages"
import {
  displayNameValidator,
  emailAddressValidator,
} from "@/lib/validation/validators"

export async function updateDisplayName(state: unknown, formData: FormData) {
  try {
    const session = await auth()
    if (!session?.user.memberId) {
      return { success: false, error: "not logged in" }
    }

    const displayName = formData.get("displayName")
    const memberId = session.user.memberId

    if (await isRecordLockedByAdmin(memberId)) {
      return { error: profileLockedMessage }
    }

    const { data, error, success } = displayNameValidator.safeParse(displayName)

    if (!success) {
      return {
        success: false,
        errors: {
          displayName: [error.flatten().fieldErrors],
        },
      }
    }

    const result = await setDisplayName(memberId, data)
    if (result.isErr()) {
      if (result.error instanceof BlockedUntilError) {
        return {
          success: false,
          errors: { displayName: [result.error.message] },
        }
      }
      return {
        success: false,
        error: "display name could not be updated",
      }
    }

    return { profile: result.value, success: true }
  } catch (error) {
    return {
      success: false,
      error: unsavedChangesError(error),
      errors: outlinedFields(error instanceof Error ? [error] : [], {
        displayName: displayNameValidator,
      }),
    }
  }
}

export async function requestEmailChange(
  state: { message?: string; errors?: FormError },
  formData: FormData
) {
  try {
    const session = await auth()
    if (!session?.user.memberId) {
      return { error: "not logged in" }
    }

    const { memberId } = session.user

    const currentEmail = session.user.email
    const greetingName = formData.get("greeting-name") as string

    const result = emailAddressValidator.safeParse(
      formData.get("email") as string
    )
    if (!result.success) {
      return fromZodError(result.error)
    }
    const email = result.data

    // three ways an entry can relate to the address on file. the same address
    // spelled differently is a change the member is entitled to make, but it
    // needs no verification.
    if (typeof currentEmail === "string") {
      if (email === currentEmail) {
        return {
          errors: { email: ["email address is the same as your current one"] },
        }
      }
      if (email.toLowerCase() === currentEmail.toLowerCase()) {
        const saved = await updateEmailSpelling(memberId, email)
        if (saved === null) {
          return {
            errors: {
              email: [
                "your email address has changed in the meantime. please reload the page and try again.",
              ],
            },
          }
        }
        return {
          success: true,
          emailUpdated: saved,
          message: "your email address is now saved as " + saved,
        }
      }
    }

    let token
    {
      const result = await generateToken(memberId, email)
      if (result.isErr()) {
        return result.error instanceof EmailTakenError
          ? { errors: { email: [result.error.message] } }
          : { error: result.error.message }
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
  } catch (error) {
    return { error: unsavedChangesError(error) }
  }
}

export async function changePassword(state: unknown, formData: FormData) {
  try {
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
      await deleteOtherSessionsForMember(memberId, session.sessionToken)

      return {
        success: true,
      }
    }

    return {
      success: false,
      error: "password could not be updated",
    }
  } catch (error) {
    return { success: false, error: unsavedChangesError(error) }
  }
}

/*
 * ends every session except the one this request came from: a borrowed laptop,
 * a phone that is gone, a browser somewhere that was never logged out. the
 * password is untouched.
 */
export async function logOutOtherDevices(): Promise<{
  success: boolean
  count?: number
  error?: string
}> {
  try {
    const session = await auth()
    if (!session?.user.memberId) {
      return { success: false, error: "not logged in" }
    }

    const count = await deleteOtherSessionsForMember(
      session.user.memberId,
      session.sessionToken
    )

    return { success: true, count }
  } catch (error) {
    return { success: false, error: genericDatabaseError(error) }
  }
}

export async function subscribeToMailingList() {
  try {
    const session = await auth()
    if (!session?.user.memberId) {
      return { error: "not logged in" }
    }

    const { memberId } = session.user

    if (await hasRecentMailingListRequest(memberId)) {
      return {
        warning:
          "your previous subscription request has already been registered. please allow a few days for our team to process it.",
      }
    }

    await setSubscribeToMailinglist(memberId)

    return { success: true }
  } catch (error) {
    return { error: genericDatabaseError(error) }
  }
}

export async function deleteAccount(state: unknown, formData: FormData) {
  try {
    const session = await auth()
    if (!session?.user.memberId) {
      return { error: "not logged in" }
    }

    const { memberId } = session.user
    const parsedMotive = leaveMotiveSchema.safeParse(
      formData.get("leaveMotive")
    )
    if (!parsedMotive.success) {
      return { error: parsedMotive.error.issues[0].message }
    }
    const motive = parsedMotive.data

    if (motive) {
      const updateResult = await updateMember(memberId, {
        leaveMotive: motive,
      })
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
  } catch (error) {
    return { error: genericDatabaseError(error) }
  }
}
