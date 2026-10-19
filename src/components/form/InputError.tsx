import type { CSSProperties, ReactNode } from "react"

import styles from "./Form.module.scss"

const InputError = ({
  error,
  style,
  id,
}: {
  error: ReactNode
  style?: CSSProperties
  // the field's aria-describedby points here
  id?: string
}) =>
  // an empty list outlines a field without a message
  Array.isArray(error) && error.length === 0 ? null : (
    <p id={id} className={styles.errorMessage} style={style}>
      {error}
    </p>
  )

const hasMessage = (error: unknown): boolean =>
  Array.isArray(error) ? error.length > 0 : !!error

const invalidAria = (marked: boolean, messageId?: string) =>
  marked
    ? {
        "aria-invalid": true as const,
        ...(messageId && { "aria-describedby": messageId }),
      }
    : {}

/** `form` keeps the ids of two forms on one page apart */
const fieldAria = (form: string) => {
  const id = (field: string) => `${form}-${field}-error`
  const labelId = (field: string) => `${form}-${field}-label`
  const props = (field: string, error: unknown) =>
    invalidAria(!!error, hasMessage(error) ? id(field) : undefined)
  return { id, labelId, props }
}

export default InputError
export { fieldAria, invalidAria }
