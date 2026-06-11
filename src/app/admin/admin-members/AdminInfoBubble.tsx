import classnames from "classnames"

import styles from "./AdminInfoBubble.module.scss"

interface Props {
  variant: "error" | "accent"
}

// a static info marker for admin-native forms: just the circle with the "i".
// unlike InfoBubble there's no hover tooltip — the help text sits beside it,
// always visible. "error" matches the display-name change warning, "accent"
// the slug fields.
const AdminInfoBubble = ({ variant }: Props) => (
  <span
    className={classnames(styles.bubble, styles[variant])}
    aria-hidden="true"
  >
    i
  </span>
)

export default AdminInfoBubble
