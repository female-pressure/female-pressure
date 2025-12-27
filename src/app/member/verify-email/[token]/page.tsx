import type { Metadata } from "next"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import { connection } from "next/server"
import { checkVerifyEmailHash } from "@/db/models/authModel"
import { decryptObject } from "@/lib/crypto"
import FlowResult from "@/components/member/FlowResult"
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

  let decrypted
  try {
    const decoded = Buffer.from(token, "base64").toString("ascii")
    decrypted = decryptObject<VerifyEmailMember>(decoded)
    if (!decrypted) {
      throw new Error("invalid member object")
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e)
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  const result = await checkVerifyEmailHash(decrypted)
  if (!result) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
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
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default VerifyEmail
