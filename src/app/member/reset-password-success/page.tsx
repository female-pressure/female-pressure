import React from "react"

import { notFound } from "next/navigation"
import redirectIfNotLoggedIn from "@/app/components/shared/redirectIfNotLoggedIn"
import LoginForm from "@/app/components/member/LoginForm"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "reset password success",
})

const ResetPasswordSuccess = async () => {
  const { session } = await redirectIfNotLoggedIn()
  if (session && session.user) {
    // in case the user has succesfully logged in and tips the
    // browsers back button
    return notFound()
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
