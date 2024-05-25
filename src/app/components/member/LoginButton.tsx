import React from "react"
import styles from "../header/desktop/HeaderDesktop.module.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUserCircle } from "@fortawesome/free-solid-svg-icons"

interface Props {
  isLoggedIn: boolean
}

const LoginButton: React.FC<Props> = ({ isLoggedIn }) => (
  <div className={styles.buttonWrapper}>
    <div className={styles.menuButton}>
      {isLoggedIn ? (
        <FontAwesomeIcon style={{ fontSize: "25px" }} icon={faUserCircle} />
      ) : (
        <span className={styles.menuContent}>login</span>
      )}
    </div>
  </div>
)

export default LoginButton
