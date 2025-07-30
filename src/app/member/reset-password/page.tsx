"use server"

import React from "react"
import Link from "next/link"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  verifyPasswordResetHash,
  destroyPasswordResetHash,
} from "@/db/models/authModel"
import FlowNode from "../../components/member/FlowNode"
import FlowResult from "../../components/member/FlowResult"
import ResetPasswordForm from "../../components/member/ResetPasswordForm"

interface Props {
  searchParams: Promise<{ token: string }>
}

export const metadata: Metadata = {
  title: "reset password",
}

const ResetPasswordPage = async ({ searchParams }: Props) => {
  const { token } = await searchParams
  if (!token) {
    return notFound()
  }

  const results = await verifyPasswordResetHash(token)
  if (results.length === 0) {
    return (
      <FlowResult title="link invalid" status="error">
        sorry, the link you have clicked is invalid. please start the process
        again <Link href="/member/forgot-password">here</Link>.
      </FlowResult>
    )
  }

  const { expired } = results[0]
  if (expired) {
    destroyPasswordResetHash(token)
    return (
      <FlowResult title="link expired" status="error">
        sorry, the link you have clicked has expired. please start the process
        again <Link href="/member/forgot-password">here</Link>.
      </FlowResult>
    )
  }

  return (
    <FlowNode>
      <h1>reset password</h1>
      <p style={{ marginBottom: "40px" }}>enter a new password:</p>
      <ResetPasswordForm token={token} />
    </FlowNode>
  )
}

export default ResetPasswordPage
