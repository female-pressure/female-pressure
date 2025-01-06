import InputError from "./InputError"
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
    {error && <InputError error={error} />}
  </div>
)

export default FormField
