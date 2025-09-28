import React from "react"
import styles from "@/app/components/form/Form.module.scss"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"

interface Step3Props {
  email: string // Email address from Step 2
}

const Step3: React.FC<Step3Props> = ({ email }) => {
  return (
    <div className={styles.formWrapper}>
      <ScrollToTopOnMount />
      <h1>verify email</h1>
      <p>to complete your application, please verify your email address.</p>
      <p>
        we sent an email to <b>{email}</b> with a verification link. the link
        will be valid for 60 minutes.
      </p>
    </div>
  )
}

export default Step3
