import React, { useState } from "react"
import Link from "next/link"
import LoginForm from "./LoginForm"
import ForgotPassword from "./ForgotPassword"
import PasswordSent from "./PasswordSent"

import styles from "./LoginWrapper.module.scss"

const LoginWrapper: React.FC = () => {
  return (
    <div className="auth-dropdown" style={{ padding: "5% 10% 5% 10%" }}>
      <div className={styles.formWrapper}>
        <LoginForm acceptsUsername={true} />
        <a href="/member/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </a>

        <hr className={styles.sperator} />
        <div className={styles.joinNetwork}>
          <span>not a member yet? </span>
          <Link href="/member/join" className={styles.joinLink}>
            join the network
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginWrapper
