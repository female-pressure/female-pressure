"use server"

import React from "react"
import { useRouter, notFound } from "next/navigation"
import LoginForm from "@/app/components/member/LoginForm"
import styles from "@/app/components/member/LoginForm.module.scss"

interface Props {
  searchParams: { token: string }
}

const ResetPasswordSuccess = () => (
  <section>
    <h1>password reset</h1>
    <p>password saved, you can now login</p>
    <LoginForm acceptsUsername={false} />
  </section>
)

export default ResetPasswordSuccess
