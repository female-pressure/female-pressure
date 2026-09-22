import styles from "./FloatingMessage.module.scss"

interface Props {
  children: React.ReactNode
}

/**
 * A message bound to a live condition: it stays while the caller renders it and
 * cannot be dismissed. Same box and place as <FlashMessage>, opposite
 * duration — a flash is shown once, this holds while the condition holds.
 *
 * No variant prop on purpose: every use so far is a warning.
 */
const FloatingMessage = ({ children }: Props) => (
  <div className={styles.floatingMessage}>
    <span className={styles.message}>{children}</span>
  </div>
)

export default FloatingMessage
