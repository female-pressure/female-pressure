import styles from "./AnimatedEye.module.scss"
import classNames from "classnames"
import React from "react"

type AnimatedEyeProps = {
  mirrored?: boolean
  className?: string
  style?: React.CSSProperties
}

export default function AnimatedEye({
  mirrored = false,
  className,
  style,
}: AnimatedEyeProps) {
  return (
    <div
      className={classNames(styles.eyeContainer, className, {
        [styles.mirrored]: mirrored,
      })}
      style={style}
    >
      <div className={`${styles.circle} ${styles.lightBlue}`} />
      <div className={`${styles.circle} ${styles.yellow}`} />
      <div className={`${styles.circle} ${styles.green}`} />
    </div>
  )
}
