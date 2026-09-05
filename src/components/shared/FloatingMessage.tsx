import styles from "./FloatingMessage.module.scss"

interface Props {
  children: React.ReactNode
}

/**
 * A message bound to a live condition: it stays for as long as the caller keeps
 * rendering it, and cannot be dismissed. The counterpart to <FlashMessage> —
 * same box, same place, opposite duration: a flash is shown once and discarded,
 * a floating message holds while the condition holds.
 *
 * Deliberately has no variant prop: every use so far is a warning. Add one when
 * a second variant actually turns up.
 */
const FloatingMessage = ({ children }: Props) => (
  <div className={styles.floatingMessage}>
    <span className={styles.message}>{children}</span>
  </div>
)

export default FloatingMessage
