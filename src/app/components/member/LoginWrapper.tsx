import React from "react"
import Link from "next/link"
import LoginForm from "./LoginForm"

import styles from "./LoginWrapper.module.scss"

interface LoginWrapperProps {
  setOpen: (open: boolean) => void
}

const LoginWrapper: React.FC<LoginWrapperProps> = ({ setOpen }) => {
  return (
    <div className="auth-dropdown" style={{ padding: "5% 10% 5% 10%" }}>
      <div className={styles.formWrapper}>
        <LoginForm acceptsUsername={true} />
        <Link
          href="/member/forgot-password"
          className={styles.forgotPassword}
          onClick={() => setOpen(false)}
        >
          forgot password?
        </Link>

        <hr className={styles.sperator} />
        <div className={styles.joinNetwork}>
          <span>not a member yet? </span>
          <Link
            href="/member/join"
            className={styles.joinLink}
            onClick={() => setOpen(false)}
          >
            join the network
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginWrapper
