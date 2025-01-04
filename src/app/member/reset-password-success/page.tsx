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
    // just in case the user has succesfully logged in and tips the
    // browsers back button
    return (
      <section>
        <h1>password reset</h1>
        <p>enjoy!</p>
      </section>
    )
  }

  return (
    <section>
      <h1>login</h1>
      <p>new password saved. you can now login.</p>
      <LoginForm redirectTo="/" acceptsUsername={false} />
    </section>
  )
}

export default ResetPasswordSuccess
