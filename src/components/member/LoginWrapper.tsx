import classnames from "classnames"
import React from "react"
import Link from "next/link"
import LoginForm from "./LoginForm"

import styles from "./LoginWrapper.module.scss"

interface Props {
  setOpen?: (open: boolean) => void
  redirectTo?: string
  noPadding?: boolean
  showLineBreak?: boolean
  onLoggedIn?: () => void
}

const LoginWrapper = ({
  setOpen,
  redirectTo,
  noPadding,
  showLineBreak,
  onLoggedIn,
}: Props) => (
  <div
    className={classnames(styles.authDropdown, noPadding && styles.noPadding)}
  >
    <div className={styles.formWrapper}>
      <LoginForm
        acceptsUsername={true}
        redirectTo={redirectTo}
        showLineBreak={showLineBreak}
        onLoggedIn={onLoggedIn}
      />
      <div className={styles.forgotPassword}>
        <Link
          href="/member/forgot-password"
          className="clickLink"
          onClick={(e) => {
            e.stopPropagation()
            if (setOpen) {
              setOpen(false)
            }
          }}
        >
          forgot password?
        </Link>
      </div>

      <hr className={styles.separator} />
      <div className={styles.joinNetwork} style={{ textAlign: "center" }}>
        {setOpen && (
          <p>
            previous website member?
            <br />
            your login still works!
          </p>
        )}
        <span>not a member yet? </span>
        <Link
          href="/join"
          className="clickLink"
          onClick={(e) => {
            e.stopPropagation()
            if (setOpen) {
              setOpen(false)
            }
          }}
        >
          join the network
        </Link>
      </div>
    </div>
  </div>
)

export default LoginWrapper
