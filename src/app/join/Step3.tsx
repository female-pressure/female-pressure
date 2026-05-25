import React from "react"
import styles from "@/components/form/Form.module.scss"

interface Props {
  email: string
  linkValidity: string
}

const Step3 = ({ email, linkValidity }: Props) => (
  <div className={styles.formWrapper}>
    <h1>verify email</h1>
    <p>
      thank you for submitting your join request. to complete your application,
      please verify your email address.
    </p>
    <p>
      we sent an email to <b>{email}</b> with a verification link. the link will
      be valid for {linkValidity}.
    </p>

    <p>if it doesn’t arrive shortly, please check your spam or junk folder.</p>
  </div>
)

export default Step3
