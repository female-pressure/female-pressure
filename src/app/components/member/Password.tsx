import classnames from "classnames"
import { useState } from "react"
import Image from "next/image"

import styles from "../../styles/form.module.scss"
import loginFormStyles from "./LoginForm.module.scss"

interface Props {
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  error: boolean
  className?: string
  placeholder: string
}

export default function Password({
  className,
  value,
  error,
  onChange,
  onBlur,
  placeholder,
}: Props) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  return (
    <span className={styles.passwordField}>
      <input
        name="password"
        type={isPasswordVisible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={true}
        className={classnames(loginFormStyles.input, className)}
        onBlur={onBlur}
      />
      <a onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
        {isPasswordVisible ? (
          <Image
            src={
              error
                ? "/symbols/error-show-pass.svg"
                : "/symbols/slashed-eye.svg"
            }
            width={30}
            height={40}
            alt="/"
          />
        ) : (
          <Image
            src={
              error ? "/symbols/error-hide-pass.svg" : "/symbols/open-eye.svg"
            }
            width={30}
            height={40}
            alt="o"
          />
        )}
      </a>
    </span>
  )
}
