import { useState } from "react"
import Eye from "../vectors/Eye"

import styles from "../form/Form.module.scss"

interface Props {
  value: string
  className?: string
}

export default function PasswordDisplay(props: Props) {
  const { value } = props
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  return (
    <span className={styles.passwordField}>
      <span className={styles.passwordText}>
        {isPasswordVisible ? value : "•".repeat(value.length || 8)}
      </span>
      <a onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
        <Eye open={!isPasswordVisible} color="#3BC0A3" />
      </a>
    </span>
  )
}
