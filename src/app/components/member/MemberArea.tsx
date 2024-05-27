"use client"
import React, { useState, useEffect } from "react"
import { useSession } from "@/lib/session"
import User from "@/interfaces/User"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginForm from "./LoginForm"
import styles from "../header/desktop/HeaderDesktop.module.scss"
import memberStyles from "./MemberArea.module.scss"


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUserCircle } from "@fortawesome/free-solid-svg-icons"

interface Props {
  user: User | null
  isAdmin: boolean
  isLoggedIn: boolean
}

const MemberArea: React.FC<Props> = ({ isLoggedIn, isAdmin }) => {
  const [open, setOpen] = useState<boolean>(false)

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey && event.shiftKey) {
      if (event.key === ";") {
        setOpen((prev) => !prev)
      }
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return (
    <div className={memberStyles.memberArea}>
      <div className={styles.buttonWrapper} onClick={() => setOpen(!open)}>
        <div className={styles.menuButton}>
          {isLoggedIn ? (
            <FontAwesomeIcon style={{ fontSize: "25px" }} icon={faUserCircle} />
          ) : (
            <span className={styles.menuContent}>login</span>
          )}
        </div>
      </div>
      <div
        className={
          memberStyles.dropdownWrapper + ` ${open ? memberStyles.open : ""}`
        }
      >
        {isLoggedIn ? <MemberAreaMenu isAdmin={isAdmin} /> : <LoginForm />}
      </div>
    </div>
  )
}

export default MemberArea
