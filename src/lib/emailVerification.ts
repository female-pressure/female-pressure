import type { EmailAddress } from "@/interfaces/Email"

import { Result, ResultAsync, err, ok, okAsync, errAsync } from "neverthrow"

import { createVerifyEmailHash } from "@/db/models/authModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { buildUrl } from "./app"
import { createRandomString } from "./auth"
import { sendMail } from "./email"
import { formatDuration } from "./timeFormat"
import { encodeToken } from "./verifyToken"
import {
  VerifyMemberEmailFactory,
  VerifyApplicantEmailFactory,
} from "@/email/VerifyEmail"
import { logError } from "@/lib/log"
import { hintOf, unsavedChangesError } from "@/lib/validation/databaseErrors"
import { emailTakenError } from "@/lib/validation/errorMessages"

type EmailVerificationToken = string

class EmailVerificationError extends Error {}

class CreateVerifyEmailHashError extends EmailVerificationError {}

export class EmailTakenError extends EmailVerificationError {}

export async function initiateEmailVerification(
  memberId: string,
  email: EmailAddress,
  greetingName: string,
  memberType: "member" | "applicant" = "member"
): Promise<Result<void, EmailVerificationError>> {
  const result = await generateToken(memberId, email)
  if (result.isErr()) {
    return errAsync(result.error)
  }

  const token = result.value
  return sendVerificationEmail(email, greetingName, token, memberType)
}

export async function generateToken(
  memberId: string,
  email: EmailAddress
): Promise<Result<EmailVerificationToken, EmailVerificationError>> {
  const randomString = createRandomString(64)
  const token = encodeToken({ randomString, memberId })

  const result = await ResultAsync.fromPromise(
    createVerifyEmailHash(memberId, randomString, email),
    handleExceptions
  )

  if (result.isErr()) {
    return result.error
  }

  if (result.value === null) {
    return errAsync(
      new CreateVerifyEmailHashError(
        "email verification hash could not be created"
      )
    )
  }

  return okAsync(token)
}

export async function sendVerificationEmail(
  emailAddress: EmailAddress,
  greetingName: string,
  token: EmailVerificationToken,
  memberType: "member" | "applicant" = "member"
) {
  const verifyEmailLink = buildUrl(`member/verify-email-redeem/${token}`)
  const emailFactory =
    memberType === "member"
      ? VerifyMemberEmailFactory
      : VerifyApplicantEmailFactory
  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "email_verify")
  )
  const verifyEmailMessage = emailFactory(
    greetingName,
    verifyEmailLink,
    linkValidity
  )
  try {
    sendMail(emailAddress, verifyEmailMessage)
  } catch (e) {
    logError(e)
    return err(new EmailVerificationError("email could not be sent"))
  }
  return ok()
}

// update_members() refuses an address another account uses, and so does the
// unique index on email_tobe. anything else is unexpected
function handleExceptions(e: unknown) {
  if (
    hintOf(e) === "email_tobe taken" ||
    (e as { constraint?: string }).constraint === "members_email_tobe_key"
  ) {
    return err(new EmailTakenError(emailTakenError))
  }
  return err(new EmailVerificationError(unsavedChangesError(e)))
}
