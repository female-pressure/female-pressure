import styles from "./AnimatedEye.module.scss"
import classNames from "classnames"

type AnimatedEyeProps = {
  mirrored?: boolean
  className?: string
}

export default function AnimatedEye({
  mirrored = false,
  className,
}: AnimatedEyeProps) {
  return (
    <div
      className={classNames(styles.eyeContainer, className, {
        [styles.mirrored]: mirrored,
      })}
    >
      <div className={`${styles.circle} ${styles.lightBlue}`} />
      <div className={`${styles.circle} ${styles.yellow}`} />
      <div className={`${styles.circle} ${styles.green}`} />
    </div>
  )
}
