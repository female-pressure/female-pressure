import React from "react"
import styles from "@/app/components/form/Form.module.scss"
import localStyles from "./styles.module.scss"

interface Step3Props {
  email: string // Email address from Step 2
}

const Step3: React.FC<Step3Props> = ({ email }) => {
  return (
    <div className={styles.formWrapper}>
      <h1>verify email</h1>
      <div className={localStyles.verificationMessage}>
        <p>to complete your application, please verify your email address.</p>
        <p>
          we sent an email to {email} with a verification link. the link will be
          valid for 60 minutes.
        </p>
      </div>
    </div>
  )
}

export default Step3
