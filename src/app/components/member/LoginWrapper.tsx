import React from "react"
import Link from "next/link"
import LoginForm from "./LoginForm"

import styles from "./LoginWrapper.module.scss"

const LoginWrapper: React.FC = () => {
  return (
    <div className="auth-dropdown" style={{ padding: "5% 10% 5% 10%" }}>
      <div className={styles.formWrapper}>
        <LoginForm acceptsUsername={true} />
        <Link href="/member/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </Link>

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
