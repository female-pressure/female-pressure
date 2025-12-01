import React from "react"
import styles from "@/components/form/Form.module.scss"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

interface Step3Props {
  email: string // Email address from Step 2
}

const Step3: React.FC<Step3Props> = ({ email }) => {
  return (
    <div className={styles.formWrapper}>
      <ScrollToTopOnMount />
      <h1>verify email</h1>
      <p>
        thank you for submitting your join request. to complete your
        application, please verify your email address.
      </p>
      <p>
        we sent an email to <b>{email}</b> with a verification link. the link
        will be valid for 60 minutes.
      </p>

      <p>
        if it doesn’t arrive shortly, please check your spam or junk folder.
      </p>
    </div>
  )
}

export default Step3
