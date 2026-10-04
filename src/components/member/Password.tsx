import classnames from "classnames"
import { useState } from "react"
import Eye from "../vectors/Eye"

import styles from "../form/Form.module.scss"

interface Props {
  id?: string
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  error: boolean
  className?: string
  placeholder: string
  name?: string
  autoComplete?: string
  // the message under the field
  errorId?: string
}

export default function Password(props: Props) {
  const {
    id,
    className,
    value,
    error,
    onChange,
    onBlur,
    placeholder,
    name = "password",
    autoComplete,
    errorId,
  } = props
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  return (
    <span
      className={classnames(styles.passwordField, error && styles.errorMark)}
    >
      <input
        id={id}
        name={name}
        type={isPasswordVisible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={true}
        className={classnames(
          styles.input,
          className,
          error && styles.inputError
        )}
        onBlur={onBlur}
        autoComplete={autoComplete}
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId : undefined}
      />
      <a onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
        <Eye
          open={!isPasswordVisible}
          color={error ? "var(--fp-error)" : "var(--fp-teal)"}
        />
      </a>
    </span>
  )
}
