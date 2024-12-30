import styles from "./Form.module.scss"

interface Props {
  label: string
  error?: string
  children: React.ReactNode
}

const FormField = ({ children, error, label }: Props) => (
  <div>
    <label className={styles.label}>
      {label}
      {children}
    </label>
    <p className={styles.inputError}>{error}</p>
  </div>
)
