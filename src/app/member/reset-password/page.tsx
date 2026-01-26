import type { Metadata } from "next"

import { connection } from "next/server"
import React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"

import {
  verifyPasswordResetHash,
  destroyPasswordResetHash,
} from "@/db/models/authModel"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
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
  if (results.length === 0) {
    return (
      <FlowResult title="link invalid" status="error">
        sorry, the link you have clicked is invalid. please start the process
        again{" "}
        <Link href="/member/forgot-password">
          <a className="errorLink">here</a>
        </Link>
        .
      </FlowResult>
    )
  }

  const { expired } = results[0]
  if (expired) {
    destroyPasswordResetHash(token)
    return (
      <FlowResult title="link expired" status="error">
        sorry, the link you have clicked has expired. please start the process
        again{" "}
        <Link href="/member/forgot-password">
          <a className="errorLink">here</a>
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
        <ResetPasswordForm token={token} />
      </FlowNode>
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default ResetPasswordPage
