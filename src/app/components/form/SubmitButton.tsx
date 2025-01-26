interface Props {
  value: string
  title?: string
  disabled?: boolean
}

import styles from "./Form.module.scss"

const SubmitButton = ({ value, title, disabled }: Props) => (
  <input
    type="submit"
    value={value}
    className={styles.submitButton}
    disabled={disabled}
    title={title}
  />
)

export default SubmitButton
