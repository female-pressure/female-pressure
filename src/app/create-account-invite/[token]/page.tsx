import type { Metadata } from "next"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import { connection } from "next/server"

import { decryptObject } from "@/lib/crypto"
import { getInviteAccountData } from "@/db/models/memberApplicationModel"
import { getWorkFields, getGenres } from "@/db/models/searchModel"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

import FlowResult from "@/components/member/FlowResult"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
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
  const { token } = await params

  let decrypted: VerifyEmailMember | null
  try {
    decrypted = decryptObject<VerifyEmailMember>(
      Buffer.from(token, "base64").toString("ascii")
    )
  } catch {
    decrypted = null
  }
  if (!decrypted || !decrypted.memberId || !decrypted.randomString) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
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
        sorry, the link you have clicked is invalid or has already been used.
      </FlowResult>
    )
  }
  if (invite.expired) {
    return (
      <FlowResult status="error" title="link expired">
        sorry, the link to create your account has expired.
      </FlowResult>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <h1>create your account</h1>
      <InviteCreateAccountForm
        token={token}
        greetingName={invite.first_name}
        firstName={invite.first_name}
        lastName={invite.last_name}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        maxCatalogLimits={maxCatalogLimits}
        linkValidity={linkValidity}
      />
    </>
  )
}

export default InviteCreateAccountPage
