import type { CSSProperties, ReactNode } from "react"

import styles from "./Form.module.scss"

const InputError = ({
  error,
  style,
}: {
  error: ReactNode
  style?: CSSProperties
}) => (
  <p className={styles.errorMessage} style={style}>
    {error}
  </p>
)

export default InputError
