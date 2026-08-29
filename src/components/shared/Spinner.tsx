import React from "react"
import classnames from "classnames"
import styles from "./Spinner.module.scss"

type SpinnerProps = {
  size?: "small" | "medium" | "large"
  speed?: "normal" | "slow" | "slower" | "slowest"
}

const Spinner: React.FC<SpinnerProps> = ({
  size = "medium",
  speed = "normal",
}) => {
  return (
    <div
      className={classnames(
        styles.spinner,
        styles[size],
        speed !== "normal" && styles[speed]
      )}
      aria-label="Loading"
      role="status"
    />
  )
}

export default Spinner
