import React from "react"
import styles from "./Spinner.module.scss"

type SpinnerProps = {
  size?: "small" | "medium" | "large"
}

const Spinner: React.FC<SpinnerProps> = ({ size = "medium" }) => {
  return (
    <div
      className={`${styles.spinner} ${styles[size]}`}
      aria-label="Loading"
      role="status"
    />
  )
}

export default Spinner
