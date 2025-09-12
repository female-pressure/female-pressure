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
        <div className={styles.forgotPassword}>
          <Link
            href="/member/forgot-password"
            className="clickLink"
            onClick={(e) => {
              e.stopPropagation()
              setOpen(false)
            }}
          >
            forgot password?
          </Link>
        </div>

        <hr className={styles.separator} />
        <div className={styles.joinNetwork} style={{ textAlign: "center" }}>
          <span>not a member yet? </span>
          <Link
            href="/member/join"
            className="clickLink"
            onClick={(e) => {
              e.stopPropagation()
              setOpen(false)
            }}
          >
            join the network
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginWrapper
