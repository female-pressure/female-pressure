"use server"

import React from "react"
import Link from "next/link"
import { useRouter, notFound } from "next/navigation"
import {
  verifyPasswordResetHash,
  destroyPasswordResetHash,
} from "@/db/models/authModel"
import FlowResult from "@/app/components/member/FlowResult"
import ResetPasswordForm from "@/app/components/member/ResetPasswordForm"

interface Props {
  searchParams: Promise<{ token: string }>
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
        the reset password token is invalid.
      </FlowResult>
    )
  }

  const { email, expired, gdpr_consent } = results[0]
  if (expired) {
    destroyPasswordResetHash(token)
    return (
      <FlowResult title="link expired" status="error">
        sorry, the link you have clicked has expired. please{" "}
        <Link href="/member/forgot-password">start the process again</Link>.
      </FlowResult>
    )
  }

  return (
    <div>
      <h1>reset password</h1>
      <p style={{ marginBottom: "40px" }}>enter a new password:</p>
      <ResetPasswordForm token={token} />
    </div>
  )
}

export default ResetPasswordPage
