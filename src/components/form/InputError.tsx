import type { CSSProperties, ReactNode } from "react"

import styles from "./Form.module.scss"

const InputError = ({
  error,
  style,
}: {
  error: ReactNode
  style?: CSSProperties
}) =>
  // an empty list outlines a field without a message, see describeDatabaseError
  Array.isArray(error) && error.length === 0 ? null : (
    <p className={styles.errorMessage} style={style}>
      {error}
    </p>
  )

export default InputError
