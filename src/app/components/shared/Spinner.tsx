import React from "react"
import styles from "./Spinner.module.scss"

const Spinner: React.FC = () => {
  return (
    <div className={styles.spinner} aria-label="Loading" role="status"></div>
  )
}

export default Spinner
