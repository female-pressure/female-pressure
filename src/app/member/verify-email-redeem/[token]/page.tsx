import { connection } from "next/server"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import React from "react"
import Link from "next/link"

import { decryptObject } from "@/lib/crypto"
import {
  checkVerifyEmailHash,
  redeemVerifyEmailHash,
} from "@/db/models/authModel"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
import LoginForm from "@/components/member/LoginForm"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

import styles from "@/components/member/LoginWrapper.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "vertify email",
})
interface Props {
  params: Promise<{ token: string }>
}

const VerifyEmailRedeem = async ({ params }: Props) => {
  await connection()
  const { token } = await params
  let decrypted
  try {
    const decoded = Buffer.from(token, "base64").toString("ascii")
    decrypted = decryptObject<VerifyEmailMember>(decoded)
    if (!decrypted) {
      throw new Error("invalid member object")
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  const checkResult = await checkVerifyEmailHash(decrypted)
  if (!checkResult) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  if (checkResult.email_verified) {
    return (
      <FlowResult title="email verified">
        the email address has already been verified.
      </FlowResult>
    )
  }

  if (!checkResult.has_verify_hash) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  if (!checkResult.matched) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked has become invalid. please check your
        inbox for a more recent verification link email or start the process
        again.
      </FlowResult>
    )
  }

  if (checkResult.expired) {
    return (
      <FlowResult status="error" title="link expired">
        sorry, the link you have clicked has expired. please start the process
        again.
      </FlowResult>
    )
  }

  const result = await redeemVerifyEmailHash(decrypted.randomString)
  if (!result) {
    return (
      <FlowResult status="error" title="database error">
        sorry, that just did not work. please start the process again.
      </FlowResult>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <FlowNode className={styles.formWrapper}>
        <h1>email verified</h1>
        <p>please only use this email address for future logins.</p>
        <LoginForm redirectTo="/" acceptsUsername={false} />
        <Link href="/member/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </Link>
      </FlowNode>
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default VerifyEmailRedeem
