"use client"

import React from "react"
import styles from "./LoginForm.module.scss"

interface Props {
  error: boolean
  children: React.ReactNode
}

const ResetPassword = (props: Props) => (
  <section>
    <h1>reset password</h1>
    {props.error ? (
      <span className={styles.loginError}>{props.children}</span>
    ) : (
      props.children
    )}
  </section>
)

export default ResetPassword
