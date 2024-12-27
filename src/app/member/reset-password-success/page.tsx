"use server"

import React from "react"
import { auth } from "../../auth"
import { useRouter, notFound } from "next/navigation"
import LoginForm from "@/app/components/member/LoginForm"
import styles from "@/app/components/member/ResetPassword.module.scss"

interface Props {
  searchParams: { token: string }
}

const ResetPasswordSuccess = async () => {
  const session = await auth()
  if (session && session.user) {
    return (
      <section>
        <h1>password reset</h1>
        <p>enjoy!</p>
      </section>
    )
  }
  return (
    <section className={styles.resetPassword}>
      <h1>password reset</h1>
      <p>new password saved. you can now login.</p>
      <LoginForm acceptsUsername={false} />
    </section>
  )
}

export default ResetPasswordSuccess
