import { connection } from "next/server"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth-server"
import { getLegacyResetAddress } from "@/db/models/authModel"
import { decodeMemberToken } from "@/lib/verifyToken"
import { accountLinkInvalidError } from "@/lib/validation/errorMessages"
import FlowResult from "@/components/member/FlowResult"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import LegacyReset from "./LegacyReset"

export const metadata: Metadata = GenerateMetaData({
  title: "reset password",
})

interface Props {
  params: Promise<{ token: string }>
}

// from the link in the legacy reset mail; opening it changes nothing
export default async function LegacyResetPage({ params }: Props) {
  await connection()
  const session = await auth()
  if (session?.user) {
    redirect("/")
  }
  const { token } = await params

  const memberId = decodeMemberToken(token, "old_login_reset_password")
  // invalid, expired, or her email is verified by now
  const address = memberId ? await getLegacyResetAddress(memberId) : null
  if (!address) {
    return (
      <FlowResult status="error" title="link invalid">
        {accountLinkInvalidError}
      </FlowResult>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <LegacyReset token={token} address={address} />
    </>
  )
}
