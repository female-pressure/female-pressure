import type { Metadata } from "next"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import { connection } from "next/server"

import { auth } from "@/lib/auth-server"

import { decodeToken } from "@/lib/verifyToken"
import { getInviteAccountData } from "@/db/models/memberApplicationModel"
import { getWorkFields, getGenres } from "@/db/models/searchModel"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

import FlowResult from "@/components/member/FlowResult"
import {
  accountLinkInvalidError,
  inviteLinkExpiredError,
} from "@/lib/validation/errorMessages"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import SignOutAndReturn from "@/components/shared/SignOutAndReturn"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import InviteCreateAccountForm from "./InviteCreateAccountForm"

export const metadata: Metadata = GenerateMetaData({
  title: "create your account",
})

interface Props {
  params: Promise<{ token: string }>
}

const InviteCreateAccountPage = async ({ params }: Props) => {
  await connection()

  // a create-account link is a logged-out flow: sign a logged-in visitor out
  // and return them here so they complete it logged out (the invite token,
  // not the session, authenticates this page)
  const session = await auth()
  const isLoggedIn = !!session?.user?.memberId

  const { token } = await params
  if (isLoggedIn) {
    return <SignOutAndReturn to={`/create-account-invite/${token}`} />
  }

  let decrypted: VerifyEmailMember | null
  try {
    decrypted = decodeToken<VerifyEmailMember>(token)
  } catch {
    decrypted = null
  }
  if (!decrypted || !decrypted.memberId || !decrypted.randomString) {
    return (
      <FlowResult status="error" title="link invalid">
        {accountLinkInvalidError}
      </FlowResult>
    )
  }

  const [
    invite,
    availableWorkFields,
    availableGenres,
    maxCatalogLimits,
    linkValidity,
  ] = await Promise.all([
    getInviteAccountData(decrypted.memberId, decrypted.randomString),
    getWorkFields(),
    getGenres(),
    getMaxCatalog(),
    getMaxCatalogInterval("members", "invite_account").then(formatDuration),
  ])
  if (!invite || !invite.matched) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid or has already been used
      </FlowResult>
    )
  }
  if (invite.expired) {
    return (
      <FlowResult status="error" title="link expired">
        {inviteLinkExpiredError}
      </FlowResult>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <InviteCreateAccountForm
        token={token}
        greetingName={invite.firstName}
        email={invite.email}
        firstName={invite.firstName}
        lastName={invite.lastName}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        maxCatalogLimits={maxCatalogLimits}
        linkValidity={linkValidity}
      />
    </>
  )
}

export default InviteCreateAccountPage
