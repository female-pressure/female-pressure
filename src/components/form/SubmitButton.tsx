import classnames from "classnames"
import type { CSSProperties } from "react"

interface Props {
  value: string
  title?: string
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

import styles from "./Form.module.scss"

const SubmitButton = ({ className, value, title, disabled, style }: Props) => (
  <input
    type="submit"
    value={value}
    className={classnames(styles.submitButton, className)}
    disabled={disabled}
    title={title}
    style={style}
  />
)

export default SubmitButton
