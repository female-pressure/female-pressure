import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import React from "react"
import { checkVerifyEmailHash } from "@/db/models/authModel"
import { decryptObject } from "@/lib/crypto"
import VerifyEmailProcess from "./VerifyEmailProcess"
import FlowResult from "../../../components/member/FlowResult"

export const dynamic = "force-dynamic"

interface Props {
  params: Promise<{ token: string }>
}

const VerifyEmail = async ({ params }: Props) => {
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
      <FlowResult title="already verified">
        <p>ythe email address has already been verified.</p>
      </FlowResult>
    )
  }

  return (
    <VerifyEmailProcess
      token={token}
      suggestedEmail={result.email_tobe || ""}
    />
  )
}

export default VerifyEmail
