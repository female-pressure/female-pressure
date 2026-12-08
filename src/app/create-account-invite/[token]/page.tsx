import type { Metadata } from "next"

import { connection } from "next/server"

import { auth } from "@/lib/auth-server"

import { getLinkState } from "@/db/models/authModel"
import { getInviteAccountData } from "@/db/models/memberApplicationModel"
import { getWorkFields, getGenres } from "@/db/models/searchModel"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

import FlowResult from "@/components/member/FlowResult"
import { linkStateResult } from "@/components/member/LinkStateResult"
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

  const [
    invite,
    availableWorkFields,
    availableGenres,
    maxCatalogLimits,
    linkValidity,
  ] = await Promise.all([
    getInviteAccountData(token),
    getWorkFields(),
    getGenres(),
    getMaxCatalog(),
    getMaxCatalogInterval("members", "invite_account").then(formatDuration),
  ])
  if (!invite) {
    return (
      linkStateResult(
        await getLinkState(token, "email_verify_hash"),
        "invite"
      ) ?? (
        <FlowResult status="error" title="link invalid">
          {accountLinkInvalidError}
        </FlowResult>
      )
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
