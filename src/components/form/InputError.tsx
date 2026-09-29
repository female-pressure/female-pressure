import type { CSSProperties, ReactNode } from "react"

import styles from "./Form.module.scss"

const InputError = ({
  error,
  style,
  id,
}: {
  error: ReactNode
  style?: CSSProperties
  // the field's aria-describedby points here, see fieldAria
  id?: string
}) =>
  // an empty list outlines a field without a message, see describeDatabaseError
  Array.isArray(error) && error.length === 0 ? null : (
    <p id={id} className={styles.errorMessage} style={style}>
      {error}
    </p>
  )

const hasMessage = (error: unknown): boolean =>
  Array.isArray(error) ? error.length > 0 : !!error

// aria for a marked field, described by the message with that id
const invalidAria = (marked: boolean, messageId?: string) =>
  marked
    ? {
        "aria-invalid": true as const,
        ...(messageId && { "aria-describedby": messageId }),
      }
    : {}

/**
 * aria for a field and its InputError: invalid while it has an error,
 * described by the message when there is one. `form` keeps two forms on one
 * page apart.
 */
const fieldAria = (form: string) => {
  const id = (field: string) => `${form}-${field}-error`
  const props = (field: string, error: unknown) =>
    invalidAria(!!error, hasMessage(error) ? id(field) : undefined)
  return { id, props }
}

export default InputError
export { fieldAria, invalidAria }
