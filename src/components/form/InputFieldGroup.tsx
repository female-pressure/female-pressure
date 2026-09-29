import classnames from "classnames"
import React from "react"

import InfoBubble from "@/components/shared/InfoBubble"
import InputError, { fieldAria } from "@/components/form/InputError"

import styles from "./Form.module.scss"

const aria = fieldAria("group")

interface Props {
  id?: string
  type: "text" | "email" | "url"
  name: string
  label: string
  placeholder: string
  info?: string
  required?: boolean
  value: string
  onChange: (ev: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (ev: React.FocusEvent<HTMLInputElement>) => void
  error?: React.ReactNode
  autoComplete?: string
}

const InputFieldGroup = ({
  id,
  type,
  name,
  label,
  placeholder,
  info,
  required = false,
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
}: Props) => (
  // data-field lets a form scroll to this field, see useScrollToField
  <div className={styles.fieldGroup} data-field={name}>
    <div className={styles.labelGroup}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span className={styles.asterisk}>*</span>}
      </label>
      {info && <InfoBubble>{info}</InfoBubble>}
    </div>
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className={classnames(styles.input, !!error && styles.inputError)}
      {...aria.props(name, error)}
    />
    {error && <InputError id={aria.id(name)} error={error} />}
  </div>
)

export default InputFieldGroup
