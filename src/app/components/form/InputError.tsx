import styles from "./Form.module.scss"

const InputError = ({ error }: { error: string | string[] }) => (
  <p className={styles.errorMessage}>{error}</p>
)

export default InputError
