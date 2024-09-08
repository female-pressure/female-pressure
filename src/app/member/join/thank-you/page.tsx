"use client"

import React from "react"
import styles from "../../components/member/LoginForm.module.scss"
import { useRouter, useSearchParams } from "next/navigation"

const ThankYou: React.FC = () => {
  const searchParams = useSearchParams()
  const email = searchParams.get("email")

  return (
    <>
      <h1>thank you</h1>
      <p>your email has been verified.</p>
      <p>you have successfully submitted your application.</p>
      <p>
        you’ll receive an email with further instructions within the next days.
      </p>
    </>
  )
}

export default ThankYou
