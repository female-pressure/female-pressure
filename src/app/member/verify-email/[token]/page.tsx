import type { Metadata } from "next"

import { connection } from "next/server"
import { checkVerifyEmailHash } from "@/db/models/authModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { decodeMemberToken } from "@/lib/verifyToken"
import FlowResult from "@/components/member/FlowResult"
import { accountLinkInvalidError } from "@/lib/validation/errorMessages"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import VerifyEmailProcess from "./VerifyEmailProcess"

export const metadata: Metadata = GenerateMetaData({
  title: "verify email",
})

interface Props {
  params: Promise<{ token: string }>
}

const VerifyEmail = async ({ params }: Props) => {
  await connection()
  const { token } = await params

  const memberId = decodeMemberToken(token, "verify_email_request")
  if (!memberId) {
    return (
      <FlowResult status="error" title="link invalid">
        {accountLinkInvalidError}
      </FlowResult>
    )
  }

  const [result, validityMinutes] = await Promise.all([
    checkVerifyEmailHash({ memberId, randomString: "" }),
    getMaxCatalogInterval("members", "email_verify"),
  ])

  if (!result) {
    return (
      <FlowResult status="error" title="link invalid">
        {accountLinkInvalidError}
      </FlowResult>
    )
  }

  if (result && result.email_verified) {
    return (
      <FlowResult title="email verified">
        <p>the email address has already been verified.</p>
      </FlowResult>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <VerifyEmailProcess
        token={token}
        suggestedEmail={result.email_tobe || ""}
        linkValidity={formatDuration(validityMinutes)}
      />
    </>
  )
}

export default VerifyEmail
