import { connection } from "next/server"
import React from "react"

import { notFound } from "next/navigation"
import { auth } from "@/lib/auth-server"
import LoginForm from "@/components/member/LoginForm"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "reset password success",
})

const ResetPasswordSuccess = async () => {
  await connection()
  const session = await auth()
  if (session && session.user) {
    // logged in meanwhile and came back with the browser's back button
    return notFound()
  }

  return (
    <section>
      <ScrollToTopOnMount />
      <h1>login</h1>
      <p>new password saved. you can now login.</p>
      <LoginForm redirectTo="/" acceptsUsername={false} />
    </section>
  )
}

export default ResetPasswordSuccess
