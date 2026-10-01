import styles from "./FloatingMessage.module.scss"

interface Props {
  children: React.ReactNode
}

/**
 * unlike a flash, it holds while the caller renders it and cannot be dismissed.
 * no variant prop on purpose: every use so far is a warning
 */
const FloatingMessage = ({ children }: Props) => (
  <div className={styles.floatingMessage}>
    <span className={styles.message}>{children}</span>
  </div>
)

export default FloatingMessage
