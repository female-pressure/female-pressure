import React from "react"

import { notFound } from "next/navigation"
import { auth } from "../../auth"
import LoginForm from "@/app/components/member/LoginForm"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "reset password success",
})

const ResetPasswordSuccess = async () => {
  const session = await auth()
  if (session && session.user) {
    // in case the user has succesfully logged in and tips the
    // browsers back button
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
