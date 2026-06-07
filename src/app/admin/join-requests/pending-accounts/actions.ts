"use server"

import { CreateAccountLinkEmail } from "@/email/CreateAccountLinkEmail"
import { auth, AuthenticationError } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { sendMail } from "@/lib/email"
import { createRandomString } from "@/lib/auth"
import { DataBaseError } from "@/db/db"
import { resetCreateAccountHash } from "@/db/models/memberApplicationModel"

export async function resendCreateAccountLink(
  email: string,
  greetingName: string
) {
  const session = await auth()
  const adminMemberId = session?.user.memberId
  if (!adminMemberId) {
    throw new AuthenticationError()
  }

  const token = createRandomString(64)
  const account_until = await resetCreateAccountHash(email, token)
  if (account_until === null) {
    throw new DataBaseError("could not set a new create-account-hash")
  }
  const createAccountLink = buildUrl("create-account", { token })

  sendMail(email, CreateAccountLinkEmail(greetingName, createAccountLink))
  return account_until
}
