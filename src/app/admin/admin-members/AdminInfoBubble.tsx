import styles from "./AdminInfoBubble.module.scss"

interface Props {
  variant?: "error" | "invited"
  title?: string
}

const AdminInfoBubble = ({ variant = "error", title }: Props) => (
  <span
    className={`${styles.bubble} ${styles[variant]}`}
    title={title}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  >
    i
  </span>
)

export default AdminInfoBubble
