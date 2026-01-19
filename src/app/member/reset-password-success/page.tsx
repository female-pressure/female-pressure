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

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default ResetPasswordSuccess
