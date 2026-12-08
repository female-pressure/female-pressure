import type { Metadata } from "next"

import { connection } from "next/server"
import React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { auth } from "@/lib/auth-server"

import {
  getLinkState,
  verifyPasswordResetHash,
  destroyPasswordResetHash,
} from "@/db/models/authModel"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
import { linkStateResult } from "@/components/member/LinkStateResult"
import ResetPasswordForm from "@/components/member/ResetPasswordForm"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "reset password",
})
interface Props {
  searchParams: Promise<{ token: string }>
}

const ResetPasswordPage = async ({ searchParams }: Props) => {
  await connection()

  const { token } = await searchParams
  if (!token) {
    return notFound()
  }

  const results = await verifyPasswordResetHash(token)

  // forgot-password sends a logged-in member home, so point her to her settings
  const unusable = results.length === 0 || results[0].expired
  if (unusable && (await auth())?.user) {
    if (results.length > 0) {
      destroyPasswordResetHash(token)
    }
    return (
      <FlowResult title="link invalid" status="error">
        sorry, the link you have clicked is invalid. you can change your
        password in your{" "}
        <Link href="/member/account-settings" className="errorLink">
          account settings
        </Link>
        .
      </FlowResult>
    )
  }
  if (results.length === 0) {
    return (
      linkStateResult(await getLinkState(token, "pw_reset_hash"), "reset") ?? (
        <FlowResult title="link invalid" status="error">
          sorry, the link you have clicked is invalid. please start the process
          again{" "}
          <Link
            href="/member/forgot-password"
            className="errorLink"
            scroll={true}
          >
            here
          </Link>
          .
        </FlowResult>
      )
    )
  }

  const { expired, email } = results[0]
  if (expired) {
    destroyPasswordResetHash(token)
    return (
      <FlowResult title="link expired" status="error">
        sorry, the link you have clicked has expired. please start the process
        again{" "}
        <Link
          href="/member/forgot-password"
          className="errorLink"
          scroll={true}
        >
          here
        </Link>
        .
      </FlowResult>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <FlowNode>
        <h1>reset password</h1>
        <p style={{ marginBottom: "40px" }}>enter a new password:</p>
        <ResetPasswordForm token={token} email={email} />
      </FlowNode>
    </>
  )
}

export default ResetPasswordPage
