import type { CSSProperties } from "react"

import styles from "./Form.module.scss"

const InputError = ({
  error,
  style,
}: {
  error: string | string[]
  style?: CSSProperties
}) => (
  <p className={styles.errorMessage} style={style}>
    {error}
  </p>
)

export default InputError
