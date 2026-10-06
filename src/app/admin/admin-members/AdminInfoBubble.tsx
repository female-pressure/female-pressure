import TableTooltip from "@/components/admin/TableTooltip"
import styles from "./AdminInfoBubble.module.scss"

interface Props {
  variant?: "error" | "invited"
  title?: string
}

const AdminInfoBubble = ({ variant = "error", title }: Props) => {
  const bubble = (
    <span
      className={`${styles.bubble} ${styles[variant]}`}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      i
    </span>
  )
  return title ? <TableTooltip text={title}>{bubble}</TableTooltip> : bubble
}

export default AdminInfoBubble
