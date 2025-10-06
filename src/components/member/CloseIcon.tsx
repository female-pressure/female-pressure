import React from "react"
import styles from "./CloseIcon.module.scss"

interface Props {
  size?: number
  className?: string
}

const CloseIcon: React.FC<Props> = ({ size = 35, className }) => {
  return (
    <div
      className={`${styles.closeIcon} ${className || ""}`}
      style={{ width: size, height: (size * 25) / 35 }}
    >
      <span className={`${styles.line} ${styles.line1}`} />
      <span className={`${styles.line} ${styles.line2}`} />
    </div>
  )
}

export default CloseIcon
