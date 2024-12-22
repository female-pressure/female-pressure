"use client"

import React from "react"
import formStyles from "./LoginForm.module.scss"
import styles from "./ResetPassword.module.scss"

interface Props {
  error: boolean
  children: React.ReactNode
}

const ResetPassword = (props: Props) => (
  <section className={styles.resetPassword}>
    <h1>reset password</h1>
    {props.error ? (
      <span className={formStyles.loginError}>{props.children}</span>
    ) : (
      props.children
    )}
  </section>
)

export default ResetPassword
