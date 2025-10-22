import React from "react"
import styles from "./LoginForm.module.scss"

interface PasswordSentProps {
  onBackToLogin: () => void
}

const PasswordSent: React.FC<PasswordSentProps> = ({ onBackToLogin }) => {
  return (
    <div className={styles.formWrapper}>
      <h1>reset link sent</h1>
      <p>
        we sent an email to ***email*** with a link to reset your password. if
        it doesn’t arrive shortly, please check your spam or junk folder.
      </p>
      <hr className={styles.separator} />
      <span onClick={onBackToLogin} className={styles.joinNetwork}>
        back to login
      </span>
    </div>
  )
}

export default PasswordSent
