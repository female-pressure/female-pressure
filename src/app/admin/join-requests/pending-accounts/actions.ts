"use server"

import { CreateAccountLinkEmail } from "@/email/CreateAccountLinkEmail"
import { auth, AuthenticationError } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { sendMail } from "@/lib/email"
import { createRandomString } from "@/lib/auth"
import { DataBaseError } from "@/db/db"
import { resetCreateAccountHash } from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

export async function resendCreateAccountLink(
  email: string,
  greetingName: string
) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    throw new AuthenticationError()
  }

  const token = createRandomString(64)
  const account_until = await resetCreateAccountHash(email, token)
  if (account_until === null) {
    throw new DataBaseError("could not set a new create-account-hash")
  }
  const createAccountLink = buildUrl("create-account", { token })
  const linkValidity = formatDuration(
    await getMaxCatalogInterval("members", "create_account")
  )

  sendMail(
    email,
    CreateAccountLinkEmail(greetingName, createAccountLink, linkValidity)
  )
  return account_until
}
