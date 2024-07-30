"use server"

import React from "react"
import Link from "next/link"
import { useRouter, notFound } from "next/navigation"
import {
  verifyPasswordResetHash,
  destroyPasswordResetHash,
} from "@/db/models/authModel"
import ResetPassword from "@/app/components/member/ResetPassword"
import ResetPasswordForm from "@/app/components/member/ResetPasswordForm"

interface Props {
  searchParams: { token: string }
}

const ResetPasswordPage = async ({ searchParams }: Props) => {
  const token = searchParams.token
  if (!token) {
    return notFound()
  }

  const results = await verifyPasswordResetHash(token)
  if (results.length === 0) {
    return (
      <ResetPassword error={true}>
        the reset password token is invalid.
      </ResetPassword>
    )
  }

  const { email, expired, gdpr_consent } = results[0]
  if (expired) {
    destroyPasswordResetHash(token)
    return (
      <ResetPassword error={true}>
        sorry, the link you have clicked has expired.
        <br /> please
        <Link href="/forgot-password">start the process again</Link>.
      </ResetPassword>
    )
  }

  return (
    <ResetPassword error={false}>
      <ResetPasswordForm token={token} gdprConsent={gdpr_consent} />
    </ResetPassword>
  )
}

export default ResetPasswordPage
