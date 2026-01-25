import type DatabaseError from "../interfaces/DatabaseError"
import type { EmailAddress } from "../interfaces/Email"

import { Result, ResultAsync, err, ok, okAsync, errAsync } from "neverthrow"

import { createVerifyEmailHash } from "../db/models/authModel"
import { buildUrl } from "./app"
import { createRandomString } from "./auth"
import { encryptObject } from "./crypto"
import { sendMail } from "./email"
import {
  VerifyMemberEmailFactory,
  VerifyApplicantEmailFactory,
} from "../email/VerifyEmail"

const VALID_MINUTES = 60

type EmailVerificationToken = string

class EmailVerificationError extends Error {}

class CreateVerifyEmailHashError extends EmailVerificationError {}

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
  return sendVerificationEmail(
    email.toLowerCase(),
    greetingName,
    token,
    memberType
  )
}

export async function generateToken(
  memberId: string,
  email: EmailAddress
): Promise<Result<EmailVerificationToken, EmailVerificationError>> {
  const randomString = createRandomString(64)
  const token = Buffer.from(encryptObject({ randomString, memberId })).toString(
    "base64"
  )

  const lowerCaseEmail = email.toLowerCase()
  const result = await ResultAsync.fromPromise(
    createVerifyEmailHash(
      memberId,
      randomString,
      lowerCaseEmail,
      VALID_MINUTES
    ),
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

export function sendVerificationEmail(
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
  const verifyEmailMessage = emailFactory(greetingName, verifyEmailLink)
  try {
    sendMail(emailAddress, verifyEmailMessage)
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e)
    return err(new EmailVerificationError("email could not be sent"))
  }
  return ok()
}

function handleExceptions(e: unknown) {
  // the following errors are emitted by the update_members postgres function,
  // executed by database triggers, guarding updates to the members table.
  // to inspect the current code of the function, see
  // db-sources/f_update_members or enter the postgres shell and issue the command:
  // \sf update_members

  if (
    (e as DatabaseError).message.indexOf("email_tobe exists in column email") >
      -1 ||
    (e as DatabaseError).message.indexOf(
      'duplicate key value violates unique constraint "members_email_tobe_key"'
    ) > -1
  ) {
    return err(
      new EmailVerificationError(
        "sorry, this email is already associated with another account. please choose a different address"
      )
    )
  }

  // eslint-disable-next-line no-console
  console.error(e)

  return err(
    new EmailVerificationError(
      "sorry, there has been a database error. please try again or contact us if the problem persists"
    )
  )
}
