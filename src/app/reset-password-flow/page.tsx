"use server"

import React from "react"
import { useRouter, notFound } from "next/navigation"
import { verifyPasswordResetHash } from "@/db/models/authModel"
import ResetPasswordForm from "@/app/components/member/ResetPasswordForm"
import styles from "@/app/components/member/LoginForm.module.scss"

interface Props {
  searchParams: { token: string }
}

const ResetPasswordFlow = async ({ searchParams }: Props) => {
  const token = searchParams.token
  if (!token) {
    return notFound()
  }

  const results = await verifyPasswordResetHash(token)
  if (results.length === 0) {
    return (
      <section>
        <h1>reset password</h1>
        <span className={styles.loginError}>
          the reset password token is invalid.
        </span>
      </section>
    )
  }

  const { email, expired } = results[0]
  return (
    <section>
      <h1>reset password</h1>
      {expired ? (
        <span className={styles.loginError}>
          the reset password token has expired.
        </span>
      ) : (
        <ResetPasswordForm token={token} />
      )}
    </section>
  )
}

export default ResetPasswordFlow
