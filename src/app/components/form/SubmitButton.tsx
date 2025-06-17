import classnames from "classnames"

interface Props {
  value: string
  title?: string
  disabled?: boolean
  className?: string
}

import styles from "./Form.module.scss"

const SubmitButton = ({ className, value, title, disabled }: Props) => (
  <input
    type="submit"
    value={value}
    className={classnames(styles.submitButton, className)}
    disabled={disabled}
    title={title}
  />
)

export default SubmitButton
